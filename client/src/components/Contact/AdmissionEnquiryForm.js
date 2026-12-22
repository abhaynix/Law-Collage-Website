"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const COURSES = ["LLB", "LLM", "Diploma in Cyber Law"];
const CATEGORIES = [
  "General",
  "OBC",
  "SC",
  "ST",
  "NT",
  "VJNT",
  "EWS",
  "Other",
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^(\+91[\s-]?)?[6-9]\d{9}$/;

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-navy-700 focus:ring-2 focus:ring-navy-700/15 transition-colors duration-fast ease-ui-out";

const labelClass = "block text-sm font-medium text-slate-800 mb-1.5";

export default function AdmissionEnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
    cetScore: "",
    course: "",
    sendCopy: false,
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!EMAIL_RE.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!PHONE_RE.test(formData.phone.trim())) {
      nextErrors.phone = "Please enter a valid 10-digit Indian mobile number.";
    }
    if (!COURSES.includes(formData.course)) {
      nextErrors.course = "Please select a course.";
    }
    if (
      formData.course === "LLB" &&
      formData.cetScore.trim() &&
      !/^\d{1,3}$/.test(formData.cetScore.trim())
    ) {
      nextErrors.cetScore = "Please enter a valid CET score.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError("");
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          course: formData.course,
          category: formData.category || null,
          cetScore:
            formData.course === "LLB" && formData.cetScore.trim()
              ? formData.cetScore.trim()
              : null,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setSubmitError(data.error || "Something went wrong. Please try again.");
        }
      } else {
        setStatus("success");
        return;
      }
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    }
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <div className="t-modal-panel bg-white rounded-xl border border-slate-200 p-8 sm:p-10 text-center">
        <CheckCircle2
          className="w-12 h-12 text-emerald-600 mx-auto mb-4"
          aria-hidden="true"
        />
        <h2 className="text-xl font-bold font-serif text-navy-950 mb-2">
          Enquiry Sent Successfully
        </h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          Thank you, <strong className="text-navy-950">{formData.name}</strong>. Our admissions team has received your enquiry for the{" "}
          <strong className="text-navy-950">{formData.course}</strong> programme and will contact you shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setFormData({
              name: "",
              email: "",
              phone: "",
              category: "",
              cetScore: "",
              course: "",
              sendCopy: false,
            });
            setStatus("idle");
          }}
          className="t-press t-focus mt-6 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-4 py-2 text-sm font-semibold text-navy-900"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-8">
      <h2 className="text-xl font-bold font-serif text-navy-950 mb-1">
        Send an Enquiry
      </h2>
      <p className="text-slate-600 text-sm mb-6 leading-relaxed">
        Fill in your details below and the college office will respond with admission guidance.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="min-w-0">
            <label htmlFor="ae-name" className={labelClass}>
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              id="ae-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              minLength={2}
              required
              aria-invalid={Boolean(errors.name)}
              className={inputClass}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-700">{errors.name}</p>
            )}
          </div>

          <div className="min-w-0">
            <label htmlFor="ae-email" className={labelClass}>
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              id="ae-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              aria-invalid={Boolean(errors.email)}
              className={inputClass}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-700">{errors.email}</p>
            )}
          </div>

          <div className="min-w-0">
            <label htmlFor="ae-phone" className={labelClass}>
              Mobile Number <span className="text-red-600">*</span>
            </label>
            <input
              type="tel"
              id="ae-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              required
              aria-invalid={Boolean(errors.phone)}
              className={inputClass}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
            )}
          </div>

          <div className="min-w-0">
            <label htmlFor="ae-category" className={labelClass}>
              Category <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <select
              id="ae-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs text-red-700">{errors.category}</p>
            )}
          </div>

          <div className="min-w-0">
            <label htmlFor="ae-course" className={labelClass}>
              Programme <span className="text-red-600">*</span>
            </label>
            <select
              id="ae-course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.course)}
              className={inputClass}
            >
              <option value="">Select programme</option>
              {COURSES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.course && (
              <p className="mt-1 text-xs text-red-700">{errors.course}</p>
            )}
          </div>

          <div
            data-open={formData.course === "LLB" ? "true" : "false"}
            className="t-accordion-panel min-w-0"
          >
            <div className="t-accordion-inner">
              <label htmlFor="ae-cet" className={labelClass}>
                MH-CET Law Score <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                type="number"
                id="ae-cet"
                name="cetScore"
                value={formData.cetScore}
                onChange={handleChange}
                placeholder="e.g. 120"
                min={0}
                max={300}
                className={inputClass}
              />
              {errors.cetScore && (
                <p className="mt-1 text-xs text-red-700">{errors.cetScore}</p>
              )}
            </div>
          </div>
        </div>

        <label className="flex items-center gap-2.5 mt-5 text-sm text-slate-600 cursor-pointer select-none">
          <input
            type="checkbox"
            name="sendCopy"
            checked={formData.sendCopy}
            onChange={handleChange}
            className="w-4 h-4 rounded border-slate-300 text-navy-900 focus:ring-navy-700"
          />
          Send a copy of this enquiry to my email
        </label>

        {submitError && (
          <div
            role="alert"
            className="t-shake mt-4 flex items-center gap-2 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{submitError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="t-press t-focus mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-6 py-3 rounded-lg disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              Send Enquiry
            </>
          )}
        </button>
      </form>
    </div>
  );
}
