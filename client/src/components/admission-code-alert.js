"use client";
import React, { useEffect, useState } from "react";
import Dialog from "@/components/ui/Dialog";
import { X, Copy, Check, ExternalLink, Megaphone } from "lucide-react";

const COLLEGE_CODE = "2603010812";
const CET_URL = "https://mahacet.org";
const SESSION_KEY = "ssnlc-cap-modal-seen";

export default function AdmissionCodeAlert() {
  const [showModal, setShowModal] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem(SESSION_KEY);
    if (!seen) {
      setShowModal(true);
    }
  }, []);

  const closeModal = () => {
    setShowModal(false);
    sessionStorage.setItem(SESSION_KEY, "1");
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(COLLEGE_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — silently ignore
    }
  };

  return (
    <>
      {showBanner && (
        <div className="bg-[var(--ink)] text-white">
          <div className="shell flex items-center gap-2 py-1.5 text-sm">
            <Megaphone className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <button type="button" onClick={() => setShowModal(true)} aria-haspopup="dialog" className="min-h-[40px] min-w-0 flex-1 text-left font-medium underline-offset-4 hover:underline">
              CAP Round option form filling is live. College code <strong className="whitespace-nowrap">{COLLEGE_CODE}</strong>
            </button>
            <button type="button" onClick={() => setShowBanner(false)} aria-label="Dismiss banner" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <Dialog open={showModal} onClose={closeModal} label="CAP Round option form filling" className="w-[26rem]">
        <div className="max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-lg bg-white p-6 text-center">
          <div className="flex justify-end">
            <button type="button" onClick={closeModal} aria-label="Close" className="-mr-3 -mt-3 flex h-11 w-11 items-center justify-center rounded-md">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <p className="text-sm font-semibold text-[var(--accent)]">Admissions 2025-26</p>
          <h2 className="mt-1 text-2xl font-bold">CAP Round Option Form Filling</h2>
          <div className="mt-5 rounded-lg bg-[var(--accent-wash)] p-4">
            <p className="text-sm">Official College Choice Code</p>
            <p className="my-2 text-3xl font-bold tabular-nums">{COLLEGE_CODE}</p>
            <button type="button" onClick={copyCode} className="btn btn-secondary">
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy code"}</span>
            </button>
            <p className="mt-3 text-xs">Enter this code in your CAP option form to choose SSNLC.</p>
          </div>
          <a href={CET_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 w-full">
            Open mahacet.org <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Dialog>
    </>
  );
}
