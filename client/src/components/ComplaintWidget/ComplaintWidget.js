"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquare, X, Loader2 } from "lucide-react";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ComplaintWidget = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((errs) => ({ ...errs, [name]: undefined }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!EMAIL_RE.test(form.email)) errs.email = "Enter a valid email address";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          subject: "New Grievance / Complaint - SSNLC Website",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", message: "" });
        setTimeout(() => setOpen(false), 1800);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-navy-700 focus:ring-2 focus:ring-navy-700/15 transition-colors duration-fast ease-ui-out";

  return (
    <div
      ref={containerRef}
      className="fixed right-0 bottom-0 z-40 flex flex-col items-end gap-3 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pr-[calc(1rem+env(safe-area-inset-right))]"
    >
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Report a grievance or complaint"
          className="t-modal-panel flex w-[calc(100vw-2rem)] max-w-[340px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        >
          <div className="flex items-center justify-between bg-navy-900 px-4 py-3 text-white">
            <span className="text-sm font-semibold">Report a Grievance</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close complaint panel"
              className="t-focus rounded-md p-1.5 transition-colors duration-fast ease-ui-out hover:bg-white/15"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <form onSubmit={handleSubmit} noValidate className="flex max-h-[70vh] flex-col gap-3 overflow-y-auto p-4">
            {status === "success" && (
              <p role="status" className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-sm text-emerald-800">
                Submitted successfully. The college office will review it shortly.
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-800">
                Unable to submit right now. Please try again or email snlawcollegeshrigonda@gmail.com.
              </p>
            )}
            <div>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name *"
                className={inputClass}
              />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email *"
                className={inputClass}
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>
            <div>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone (optional)"
                className={inputClass}
              />
            </div>
            <div>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your Grievance / Message *"
                rows={4}
                className={`${inputClass} resize-none`}
              />
              {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="t-press t-focus flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
              {loading ? "Submitting..." : "Submit Grievance"}
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close grievance panel" : "Open grievance panel"}
        aria-expanded={open}
        className="t-press t-focus flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-white shadow-lg border border-navy-800 hover:bg-navy-800 sm:h-13 sm:w-13"
      >
        {open ? <X size={22} aria-hidden="true" /> : <MessageSquare size={22} aria-hidden="true" />}
      </button>
    </div>
  );
};

export default ComplaintWidget;
