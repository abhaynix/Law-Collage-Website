"use client";

import React, { useEffect, useState } from "react";
import { Mail, Phone, ArrowLeft, ReceiptText, Printer, AlertCircle } from "lucide-react";
import Link from "next/link";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";
const formatRupees = (amount) => `₹${Number(amount).toLocaleString("en-IN")}/-`;

export default function FeesStructurePage() {
  const [feeCategories, setFeeCategories] = useState([]);
  const [selectedFeeIds, setSelectedFeeIds] = useState([]);
  const [summary, setSummary] = useState({ fees: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_BASE_URL}/fees`, { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Unable to load fees.");
        const fees = Array.isArray(data.fees) ? data.fees : [];
        setFeeCategories(fees);
        setSelectedFeeIds(fees.map((fee) => fee.id));
      })
      .catch((fetchError) => setError(fetchError.message || "Unable to load fees."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (selectedFeeIds.length === 0) {
      setSummary({ fees: [], total: 0 });
      return;
    }
    if (feeCategories.length === 0) return;

    fetch(`${API_BASE_URL}/fees/quote`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ feeIds: selectedFeeIds }),
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Unable to calculate the fee total.");
        setSummary(data);
        setError("");
      })
      .catch((quoteError) => setError(quoteError.message || "Unable to calculate the fee total."));
  }, [feeCategories, selectedFeeIds]);

  const totalFees = feeCategories.reduce((sum, fee) => sum + Number(fee.amount || 0), 0);
  const toggleFee = (feeId) => {
    setError("");
    setSelectedFeeIds((current) =>
      current.includes(feeId) ? current.filter((id) => id !== feeId) : [...current, feeId]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/academics"
          className="t-focus inline-flex items-center gap-1.5 text-sm font-medium text-navy-800 hover:text-navy-950 mb-6 print:hidden"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Academics
        </Link>

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <ReceiptText className="h-6 w-6 text-navy-800 shrink-0" aria-hidden="true" />
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950">
              Fees Structure
            </h1>
          </div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Select applicable fee categories below to generate a reference fee summary.
          </p>
        </header>

        <section
          aria-labelledby="fee-selection-heading"
          className="mb-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
        >
          <h2 id="fee-selection-heading" className="mb-4 text-base font-bold text-navy-950">
            Select fee categories
          </h2>

          {loading ? (
            <div className="space-y-3 py-2" role="status" aria-label="Loading fee categories">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="t-skeleton h-11 rounded-lg" aria-hidden="true" />
              ))}
            </div>
          ) : feeCategories.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600">
              Fee categories are currently unavailable. Please contact the college office for the latest fee schedule.
            </div>
          ) : (
            <fieldset className="divide-y divide-slate-100 text-sm">
              <legend className="sr-only">Fee categories</legend>
              {feeCategories.map((fee) => (
                <label
                  key={fee.id}
                  className="flex cursor-pointer items-center justify-between gap-4 py-3.5 hover:bg-slate-50/70 px-2 -mx-2 rounded-lg transition-colors duration-fast ease-ui-out"
                >
                  <span className="flex items-center gap-3 text-slate-800 min-w-0">
                    <input
                      type="checkbox"
                      checked={selectedFeeIds.includes(fee.id)}
                      onChange={() => toggleFee(fee.id)}
                      className="h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-700 shrink-0"
                    />
                    <span className="break-words">{fee.name}</span>
                  </span>
                  <span className="font-semibold text-navy-950 tabular-nums shrink-0">
                    {formatRupees(fee.amount)}
                  </span>
                </label>
              ))}
            </fieldset>
          )}

          <div className="mt-6 rounded-lg bg-slate-50 border border-slate-200 p-4 sm:p-5" aria-live="polite">
            <h3 className="text-sm font-bold uppercase tracking-wider text-navy-800 mb-3">
              Summary Estimate
            </h3>
            {summary.fees.length === 0 && !loading ? (
              <p className="text-sm text-slate-500">Select at least one category to calculate the total.</p>
            ) : (
              summary.fees.map((fee) => (
                <div key={fee.id} className="mt-1.5 flex justify-between gap-4 text-sm text-slate-700">
                  <span className="min-w-0 break-words">{fee.name}</span>
                  <span className="tabular-nums shrink-0">{formatRupees(fee.amount)}</span>
                </div>
              ))
            )}
            <div className="mt-4 flex justify-between gap-4 border-t border-slate-300 pt-3 text-lg font-bold text-navy-950">
              <span>Total</span>
              <span className="tabular-nums">{loading ? "Loading…" : formatRupees(summary.total)}</span>
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-4 flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              disabled={loading || summary.fees.length === 0}
              className="t-press t-focus inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print summary
            </button>
            <p className="text-xs text-slate-500">
              Reference estimate only — not a payment receipt.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="fee-contact-heading"
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
        >
          <h2 id="fee-contact-heading" className="mb-3 text-sm font-bold text-navy-950">
            Fee-related enquiries
          </h2>
          <div className="space-y-2 text-sm text-slate-700">
            <a href="tel:+919404449696" className="t-focus flex items-center gap-2.5 hover:text-navy-950">
              <Phone className="h-4 w-4 shrink-0 text-navy-800" aria-hidden="true" />
              <span>+91 9404449696</span>
            </a>
            <a href="mailto:snlawcollegeshrigonda@gmail.com" className="t-focus flex items-center gap-2.5 hover:text-navy-950 break-all">
              <Mail className="h-4 w-4 shrink-0 text-navy-800" aria-hidden="true" />
              <span>snlawcollegeshrigonda@gmail.com</span>
            </a>
          </div>
          {feeCategories.length > 0 && (
            <dl className="mt-5 divide-y divide-slate-100 border-t border-slate-200 text-sm">
              {feeCategories.map((fee) => (
                <div key={fee.id} className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-slate-600 min-w-0 break-words">{fee.name}</dt>
                  <dd className="font-semibold text-navy-950 tabular-nums shrink-0">{formatRupees(fee.amount)}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 pt-3 text-base">
                <dt className="font-bold text-navy-950">Full Total</dt>
                <dd className="font-bold text-navy-950 tabular-nums">{formatRupees(totalFees)}</dd>
              </div>
            </dl>
          )}
        </section>
      </div>
    </div>
  );
}
