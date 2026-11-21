"use client";
import React, { useEffect, useState } from "react";
import { Mail, Phone, ArrowLeft, ReceiptText, Printer } from "lucide-react";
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
        const feeIds = (data.fees || []).map((fee) => fee.id);
        setFeeCategories(data.fees || []);
        setSelectedFeeIds(feeIds);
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

  const totalFees = feeCategories.reduce((sum, fee) => sum + fee.amount, 0);
  const toggleFee = (feeId) => {
    setError("");
    setSelectedFeeIds((current) => current.includes(feeId)
      ? current.filter((id) => id !== feeId)
      : [...current, feeId]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-4 py-12">
      <main className="mx-auto max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
          <ReceiptText className="h-10 w-10 text-blue-700" aria-hidden="true" />
        </div>
        <h1 className="mb-3 text-3xl font-bold text-blue-900 md:text-4xl">Fees Structure</h1>
        <p className="mb-8 leading-relaxed text-gray-600">Select fee categories to see your server-verified fee summary.</p>

        <section aria-labelledby="fee-selection-heading" className="mb-8 rounded-2xl border border-blue-100 bg-white p-6 text-left shadow-md">
          <h2 id="fee-selection-heading" className="mb-4 text-lg font-semibold text-blue-900">Select fees</h2>
          {loading ? <p role="status" className="py-4 text-sm text-gray-600">Loading fee categories…</p> : (
            <fieldset className="divide-y divide-gray-100 text-sm">
              <legend className="sr-only">Fee categories</legend>
              {feeCategories.map((fee) => (
                <label key={fee.id} className="flex cursor-pointer items-center justify-between gap-4 py-3">
                  <span className="flex items-center gap-3 text-gray-700">
                    <input type="checkbox" checked={selectedFeeIds.includes(fee.id)} onChange={() => toggleFee(fee.id)} className="h-4 w-4 rounded border-gray-300 text-blue-700 focus:ring-blue-600" />
                    {fee.name}
                  </span>
                  <span className="font-semibold text-gray-900">{formatRupees(fee.amount)}</span>
                </label>
              ))}
            </fieldset>
          )}

          <div className="mt-5 rounded-xl bg-blue-50 p-4" aria-live="polite">
            <h3 className="text-base font-bold text-blue-950">Payment summary</h3>
            {summary.fees.map((fee) => <div key={fee.id} className="mt-2 flex justify-between gap-4 text-sm text-gray-700"><span>{fee.name}</span><span>{formatRupees(fee.amount)}</span></div>)}
            <div className="mt-3 flex justify-between gap-4 border-t border-blue-200 pt-3 text-lg font-bold text-blue-950"><span>Total Fees</span><span>{loading ? "Loading…" : formatRupees(summary.total)}</span></div>
          </div>
          <p className="mt-3 text-xs text-gray-500">Fee summary only; payment processing is not available on this website.</p>
          {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
          <button type="button" onClick={() => window.print()} disabled={loading || summary.fees.length === 0} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-900 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50 print:hidden">
            <Printer className="h-4 w-4" aria-hidden="true" /> Print fee summary
          </button>
          <p className="mt-2 text-xs text-gray-500">The printed summary is not a payment receipt.</p>
        </section>

        <section aria-labelledby="fee-contact-heading" className="mb-8 rounded-2xl border border-blue-100 bg-white p-6 text-left shadow-md">
          <h2 id="fee-contact-heading" className="mb-4 text-sm font-semibold text-blue-800">For fee-related queries, reach out to us:</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3"><Phone className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" /><span className="text-sm text-gray-700">9404449696</span></div>
            <div className="flex items-center gap-3"><Mail className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" /><span className="break-all text-sm text-gray-700">snlawcollegeshrigonda@gmail.com</span></div>
          </div>
          <dl className="mt-5 divide-y divide-gray-100 border-t border-gray-100 text-sm">
            {feeCategories.map((fee) => <div key={fee.id} className="flex items-center justify-between gap-4 py-3"><dt className="text-gray-600">{fee.name}</dt><dd className="font-semibold text-gray-900">{formatRupees(fee.amount)}</dd></div>)}
            <div className="flex items-center justify-between gap-4 pt-4 text-base"><dt className="font-bold text-blue-900">Total Fees</dt><dd className="font-bold text-blue-900">{loading ? "Loading…" : formatRupees(totalFees)}</dd></div>
          </dl>
        </section>

        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 transition-colors hover:text-blue-900">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Home
        </Link>
      </main>
    </div>
  );
}
