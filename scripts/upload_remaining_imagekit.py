#!/usr/bin/env python3
"""Scan client/public for images missing from ImageKit and upload them.

Uses only the Python standard library (no extra pip packages required).

Usage:
  python3 scripts/upload_remaining_imagekit.py --dry-run
  python3 scripts/upload_remaining_imagekit.py
  python3 scripts/upload_remaining_imagekit.py --verify-remote
"""

import argparse
import base64
import json
import mimetypes
import os
import re
import sys
import urllib.error
import urllib.request
import uuid
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
CLIENT_DIR = ROOT_DIR / "client"
PUBLIC_DIR = CLIENT_DIR / "public"
MAPPING_PATH = ROOT_DIR / "scripts" / "imagekit-url-mapping.json"
ARCHIVE_DIR_NAME = "_migrated-archive"

EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".avif",
    ".gif",
    ".svg",
    ".heic",
    ".ico",
    ".mp4",
}

UPLOAD_ENDPOINT = "https://upload.imagekit.io/api/v1/files/upload"


def load_env_file(path: Path) -> None:
    if not path.is_file():
        return
    for raw_line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip()
        if not key or key in os.environ:
            continue
        if (value.startswith('"') and value.endswith('"')) or (
            value.startswith("'") and value.endswith("'")
        ):
            value = value[1:-1]
        os.environ[key] = value


def sanitize(name: str) -> str:
    return re.sub(r"[^a-zA-Z0-9_-]", "_", name)


def get_folder(rel_path: str) -> str:
    parent = os.path.dirname(rel_path)
    if parent in ("", "/", "."):
        return "/"
    parts = [sanitize(p) for p in parent.split("/") if p]
    return "/" + "/".join(parts) if parts else "/"


def load_mapping() -> dict:
    if not MAPPING_PATH.is_file():
        return {}
    return json.loads(MAPPING_PATH.read_text(encoding="utf-8"))


def save_mapping(mapping: dict) -> None:
    tmp_path = MAPPING_PATH.with_suffix(".json.tmp")
    tmp_path.write_text(json.dumps(mapping, indent=2) + "\n", encoding="utf-8")
    tmp_path.replace(MAPPING_PATH)


def scan_local_images() -> list[tuple[Path, str]]:
    found: list[tuple[Path, str]] = []
    for dirpath, dirnames, filenames in os.walk(PUBLIC_DIR):
        dirnames[:] = [d for d in sorted(dirnames) if d != ARCHIVE_DIR_NAME]
        for filename in sorted(filenames):
            ext = Path(filename).suffix.lower()
            if ext not in EXTENSIONS:
                continue
            full_path = Path(dirpath) / filename
            rel_path = "/" + full_path.relative_to(PUBLIC_DIR).as_posix()
            found.append((full_path, rel_path))
    return found


def is_remote_url_live(url: str, timeout: float = 10.0) -> bool:
    req = urllib.request.Request(url, method="HEAD")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return 200 <= resp.status < 400
    except urllib.error.HTTPError as err:
        if err.code == 405:
            req = urllib.request.Request(url, method="GET")
            try:
                with urllib.request.urlopen(req, timeout=timeout) as resp:
                    return 200 <= resp.status < 400
            except Exception:
                return False
        return False
    except Exception:
        return False


def build_multipart(fields: dict[str, str], file_field: str, file_name: str, file_bytes: bytes, content_type: str) -> tuple[bytes, str]:
    boundary = f"----ImageKitUpload{uuid.uuid4().hex}"
    body = bytearray()

    for key, value in fields.items():
        body.extend(f"--{boundary}\r\n".encode("utf-8"))
        body.extend(f'Content-Disposition: form-data; name="{key}"\r\n\r\n'.encode("utf-8"))
        body.extend(value.encode("utf-8"))
        body.extend(b"\r\n")

    body.extend(f"--{boundary}\r\n".encode("utf-8"))
    body.extend(
        f'Content-Disposition: form-data; name="{file_field}"; filename="{file_name}"\r\n'.encode("utf-8")
    )
    body.extend(f"Content-Type: {content_type}\r\n\r\n".encode("utf-8"))
    body.extend(file_bytes)
    body.extend(b"\r\n")
    body.extend(f"--{boundary}--\r\n".encode("utf-8"))

    return bytes(body), f"multipart/form-data; boundary={boundary}"


def upload_to_imagekit(full_path: Path, rel_path: str, private_key: str) -> str:
    ext = full_path.suffix
    sanitized_name = sanitize(full_path.stem) + ext
    folder = get_folder(rel_path)
    content_type = mimetypes.guess_type(full_path.name)[0] or "application/octet-stream"
    file_bytes = full_path.read_bytes()

    body, multipart_content_type = build_multipart(
        fields={
            "fileName": sanitized_name,
            "folder": folder,
            "useUniqueFileName": "false",
        },
        file_field="file",
        file_name=sanitized_name,
        file_bytes=file_bytes,
        content_type=content_type,
    )

    auth_token = base64.b64encode(f"{private_key}:".encode("utf-8")).decode("ascii")
    req = urllib.request.Request(
        UPLOAD_ENDPOINT,
        data=body,
        method="POST",
        headers={
            "Authorization": f"Basic {auth_token}",
            "Content-Type": multipart_content_type,
        },
    )

    with urllib.request.urlopen(req, timeout=60) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload["url"]


def main() -> int:
    parser = argparse.ArgumentParser(description="Upload remaining client/public images to ImageKit.")
    parser.add_argument("--dry-run", action="store_true", help="List remaining images without uploading.")
    parser.add_argument(
        "--verify-remote",
        action="store_true",
        help="Also send HEAD checks for mapped URLs to find broken/404 remote assets.",
    )
    args = parser.parse_args()

    load_env_file(ROOT_DIR / ".env")
    load_env_file(CLIENT_DIR / ".env")
    load_env_file(CLIENT_DIR / ".env.local")

    mapping = load_mapping()
    local_images = scan_local_images()

    remaining: list[tuple[Path, str, str]] = []
    for full_path, rel_path in local_images:
        mapped_url = mapping.get(rel_path)
        if not mapped_url:
            remaining.append((full_path, rel_path, "not in mapping"))
        elif args.verify_remote and not is_remote_url_live(mapped_url):
            remaining.append((full_path, rel_path, f"remote check failed ({mapped_url})"))

    print(f"Scanned {len(local_images)} local image(s) in client/public.")
    print(f"Already mapped in scripts/imagekit-url-mapping.json: {len(local_images) - sum(1 for _, _, r in remaining if r == 'not in mapping')}")
    print(f"Remaining to upload: {len(remaining)}")

    if not remaining:
        return 0

    for _, rel_path, reason in remaining:
        print(f"  - {rel_path} ({reason})")

    if args.dry_run:
        print("\nDry run complete. No files uploaded.")
        return 0

    private_key = os.environ.get("IMAGEKIT_PRIVATE_KEY", "").strip()
    if not private_key:
        print(
            "\nERROR: IMAGEKIT_PRIVATE_KEY is not set in the environment or .env / client/.env.",
            file=sys.stderr,
        )
        return 1

    uploaded = 0
    failed = 0
    for full_path, rel_path, _ in remaining:
        try:
            url = upload_to_imagekit(full_path, rel_path, private_key)
            mapping[rel_path] = url
            uploaded += 1
            print(f"Uploaded: {rel_path} -> {url}")
        except urllib.error.HTTPError as err:
            failed += 1
            detail = err.read().decode("utf-8", errors="ignore")
            print(f"FAILED: {rel_path} (HTTP {err.code}) {detail}", file=sys.stderr)
        except Exception as err:
            failed += 1
            print(f"FAILED: {rel_path} ({err})", file=sys.stderr)

    if uploaded > 0:
        save_mapping(mapping)

    print(f"\nDone: {uploaded} uploaded, {failed} failed. Total mapped entries: {len(mapping)}")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
