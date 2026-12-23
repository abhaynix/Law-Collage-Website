"use client";
import React, { useEffect, useState } from "react";
import { Mail, Phone, Printer } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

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

  const toggleFee = (feeId) => {
    setError("");
    setSelectedFeeIds((current) => current.includes(feeId)
      ? current.filter((id) => id !== feeId)
      : [...current, feeId]);
  };

  return (
    <>
      <PageHeader title="Fee structure">
        Choose the fee categories that apply to you. The total is calculated by the college server.
      </PageHeader>
      <div className="shell section grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-labelledby="fee-selection-heading" className="card p-4 sm:p-6">
          <h2 id="fee-selection-heading" className="mb-3 text-xl font-bold">Select fees</h2>
          {loading ? (
            <div role="status" aria-label="Loading fee categories" className="space-y-3">
              {[0, 1, 2, 3].map((i) => <div key={i} className="skeleton h-10 w-full" />)}
            </div>
          ) : feeCategories.length === 0 ? (
            <p className="text-sm text-slate-700">Fee details are not available here right now. Please contact the college office.</p>
          ) : (
            <fieldset className="divide-y text-sm">
              <legend className="sr-only">Fee categories</legend>
              {feeCategories.map((fee) => (
                <label key={fee.id} className="flex min-h-[48px] cursor-pointer items-center justify-between gap-4 py-2">
                  <span className="flex min-w-0 items-center gap-3">
                    <input type="checkbox" checked={selectedFeeIds.includes(fee.id)} onChange={() => toggleFee(fee.id)} className="h-5 w-5 shrink-0 rounded border-slate-300 text-[var(--ink)] focus:ring-[var(--ink)]" />
                    {fee.name}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums">{formatRupees(fee.amount)}</span>
                </label>
              ))}
            </fieldset>
          )}

          <div className="mt-5 rounded-lg bg-[var(--wash)] p-4" aria-live="polite">
            <h3 className="font-bold">Payment summary</h3>
            {summary.fees.map((fee) => (
              <div key={fee.id} className="mt-2 flex justify-between gap-4 text-sm">
                <span className="min-w-0">{fee.name}</span>
                <span className="whitespace-nowrap tabular-nums">{formatRupees(fee.amount)}</span>
              </div>
            ))}
            <div className="mt-3 flex justify-between gap-4 border-t pt-3 text-lg font-bold">
              <span>Total fees</span>
              <span className="whitespace-nowrap tabular-nums">{loading ? "Loading…" : formatRupees(summary.total)}</span>
            </div>
          </div>
          {error && <p role="alert" className="mt-3 text-sm text-[var(--danger)]">{error}</p>}
          <p className="mt-3 text-sm text-slate-600">Fee summary only; payment processing is not available on this website. The printed summary is not a payment receipt.</p>
          <button type="button" onClick={() => window.print()} disabled={loading || summary.fees.length === 0} className="btn btn-secondary mt-4 disabled:cursor-not-allowed disabled:opacity-50 print:hidden">
            <Printer className="h-4 w-4" aria-hidden="true" /> Print fee summary
          </button>
        </section>

        <aside aria-labelledby="fee-contact-heading" className="card p-4 sm:p-6 print:hidden">
          <h2 id="fee-contact-heading" className="mb-3 text-lg font-bold">Questions about fees?</h2>
          <a href="tel:+919404449696" className="flex min-h-[44px] items-center gap-3"><Phone className="h-4 w-4 shrink-0" aria-hidden="true" />9404449696</a>
          <a href="mailto:snlawcollegeshrigonda@gmail.com" className="flex min-h-[44px] items-center gap-3 text-sm"><Mail className="h-4 w-4 shrink-0" aria-hidden="true" /><span className="min-w-0 break-all">snlawcollegeshrigonda@gmail.com</span></a>
        </aside>
      </div>
    </>
  );
}
