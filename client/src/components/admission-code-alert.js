"use client";

import React, { useEffect, useState, useCallback } from "react";
import { X, Copy, Check, ExternalLink } from "lucide-react";

const COLLEGE_CODE = "2603010812";
const CET_URL = "https://mahacet.org";
const SESSION_KEY = "ssnlc-cap-modal-seen";

export default function AdmissionCodeAlert() {
  const [showModal, setShowModal] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [copied, setCopied] = useState(false);

  const closeModal = useCallback(() => {
    setShowModal(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(SESSION_KEY);
      if (!seen) setShowModal(true);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!showModal) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [showModal, closeModal]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(COLLEGE_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <>
      {showBanner && (
        <div className="bg-crimson-50 border-b border-crimson-200">
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="t-focus flex items-center gap-2 text-left min-w-0 rounded"
            >
              <span className="w-2 h-2 rounded-full bg-brass-600 shrink-0" aria-hidden="true" />
              <span className="text-navy-950 text-xs sm:text-sm font-medium">
                CAP Round Option Form — Choice Code{" "}
                <strong className="font-mono font-bold text-navy-900">{COLLEGE_CODE}</strong>
              </span>
            </button>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="t-press t-focus text-xs font-semibold bg-navy-900 text-white px-3 py-1.5 rounded-md hover:bg-navy-800"
              >
                View Code
              </button>
              <button
                type="button"
                onClick={() => setShowBanner(false)}
                aria-label="Dismiss admission banner"
                className="t-focus text-slate-600 hover:text-navy-950 p-1.5 rounded-md transition-colors duration-fast ease-ui-out"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div
          className="t-modal-backdrop fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center px-4"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cap-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="t-modal-panel relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-2xl border border-slate-200"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close dialog"
              className="t-focus absolute top-3 right-3 text-slate-500 hover:text-navy-950 p-2 rounded-lg hover:bg-slate-100 transition-colors duration-fast ease-ui-out"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="px-6 pt-7 pb-5">
              <p className="text-brass-700 text-xs font-semibold uppercase tracking-wider mb-1.5">
                MH-CET Law Admissions
              </p>
              <h2 id="cap-modal-title" className="text-2xl font-bold font-serif text-navy-950 leading-snug">
                CAP Round Option Form
              </h2>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                Use the official SSNLC college choice code below when filling out your option form on the State CET Cell portal.
              </p>
            </div>

            <div className="t-border-beam mx-6 mb-6 bg-slate-50 rounded-lg p-5 text-center border border-slate-200">
              <p className="text-slate-600 text-xs font-semibold uppercase tracking-wider mb-1.5">
                Official Choice Code
              </p>
              <p className="text-navy-950 font-mono text-3xl sm:text-4xl font-bold tracking-wider mb-4">
                {COLLEGE_CODE}
              </p>
              <button
                type="button"
                onClick={copyCode}
                className="t-press t-focus inline-flex items-center gap-2 bg-navy-900 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-navy-800"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" aria-hidden="true" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" /> Copy Code
                  </>
                )}
              </button>
            </div>

            <div className="px-6 pb-6">
              <a
                href={CET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="t-press t-focus w-full flex items-center justify-center gap-2 bg-crimson-600 hover:bg-crimson-700 text-white font-semibold text-sm py-3 rounded-lg"
              >
                Open State CET Portal
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <p className="text-center text-slate-500 text-xs mt-3">
                Official website: mahacet.org
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
