"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageProvider";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^(\+91[\-\s]?)?[6-9]\d{9}$/;

const CATEGORY_OPTIONS = [
  "General",
  "OBC",
  "SC",
  "ST",
  "NT",
  "VJNT",
  "EWS",
  "Other",
];

export default function ReachUsForm() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    course: "",
    branch: "",
    category: "",
    cetScore: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  // Auto-set branch when course changes
  useEffect(() => {
    if (formData.course === "LLB") {
      setFormData((prev) => ({ ...prev, branch: "Business Law" }));
    } else if (formData.course === "Diploma in Cyber Law") {
      setFormData((prev) => ({ ...prev, branch: "Cyber Law", cetScore: "" }));
    } else if (formData.course === "LLM") {
      setFormData((prev) => ({ ...prev, branch: "", cetScore: "" })); // Force user to actively choose
    }
    // CET Score only applies to LLB — clear it whenever course isn't LLB
    if (formData.course !== "LLB") {
      setFormData((prev) => ({ ...prev, cetScore: "" }));
    }
  }, [formData.course]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    // Clear the field's error as soon as the user edits it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const next = {};

    if (formData.name.trim().length < 2) {
      next.name = "form.errName2";
    }

    if (!EMAIL_REGEX.test(formData.email.trim())) {
      next.email = "form.errEmail2";
    }

    if (!PHONE_REGEX.test(formData.mobile.trim())) {
      next.mobile = "form.errMobile";
    }

    if (!formData.course) {
      next.course = "form.errCourse";
    }

    if (formData.course === "LLM" && !formData.branch) {
      next.branch = "form.errBranch";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus("");

    if (!validate()) {
      setSubmitStatus("error");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "81d3b850-23f0-4ead-b88e-d1ab316bae7d",
          ...formData,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed: ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          mobile: "",
          course: "",
          branch: "",
          category: "",
          cetScore: "",
        });
        setErrors({});
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error:", error);
      setSubmitStatus("error");
    }
    setIsSubmitting(false);
  };

  const inputClass = (field) =>
    `mt-1 block w-full rounded-md shadow-sm transition duration-300 ease-in-out focus:ring-blue-500 ${
      errors[field]
        ? "border-red-400 focus:border-red-500"
        : "border-gray-300 focus:border-blue-500 hover:border-blue-400"
    }`;

  return (
    <div id="admission-enquiry" className="py-12 bg-gray-50">
      <div className="lg:text-center mb-12"></div>
      <div className="container mx-auto px-4">
        <div
          className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8 transition-all duration-300 hover:shadow-xl"
          role="form"
          aria-labelledby="enquiry-title"
        >
          <h2
            id="enquiry-title"
            className="text-3xl font-bold text-center mb-8 text-gray-800 relative"
          >
            <div className="flex justify-center mb-6">
              <Image
                src="https://ik.imagekit.io/sk67opnzi/images/logo.png"
                alt={t("form.collegeLogo")}
                width={150}
                height={150}
              />
            </div>
            <span className="relative inline-block">
              {t("nav.enquiry")}
              <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-500 transform origin-left transition-transform duration-300"></span>
            </span>
          </h2>
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <p className="text-gray-600 text-center mb-6">
              {t("form.intro")}
            </p>

            {/* 1. Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                {t("form.name")}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t("form.namePh")}
                minLength={2}
                className={inputClass("name")}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                required
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-xs text-red-600">
                  {t(errors.name)}
                </p>
              )}
            </div>

            {/* 2. Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                {t("form.email")}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t("form.emailPh")}
                className={inputClass("email")}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                required
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-xs text-red-600">
                  {t(errors.email)}
                </p>
              )}
            </div>

            {/* 3. Phone Number */}
            <div>
              <label
                htmlFor="mobile"
                className="block text-sm font-medium text-gray-700"
              >
                {t("form.phone")}
              </label>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder={t("form.phonePh")}
                className={inputClass("mobile")}
                aria-invalid={!!errors.mobile}
                aria-describedby={errors.mobile ? "mobile-error" : undefined}
                required
              />
              {errors.mobile && (
                <p id="mobile-error" className="mt-1 text-xs text-red-600">
                  {t(errors.mobile)}
                </p>
              )}
            </div>

            {/* 4. Course (select) */}
            <div>
              <label
                htmlFor="course"
                className="block text-sm font-medium text-gray-700"
              >
                {t("form.course")} <span className="text-red-500">*</span>
              </label>
              <select
                id="course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                className={inputClass("course")}
                required
              >
                <option value="">{t("form.selectCourse")}</option>
                <option value="LLM">{t("opt.llm")}</option>
                <option value="LLB">{t("opt.llb")}</option>
                <option value="Diploma in Cyber Law">
                  {t("nav.cyber")}
                </option>
              </select>
              {errors.course && (
                <p className="mt-1 text-xs text-red-600">{t(errors.course)}</p>
              )}
            </div>

            {/* 5. Branch (conditional) - only shows for LLM */}
            {formData.course === "LLM" && (
              <div>
                <label
                  htmlFor="branch"
                  className="block text-sm font-medium text-gray-700"
                >
                  {t("form.branch")} <span className="text-red-500">*</span>
                </label>
                <select
                  id="branch"
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  className={inputClass("branch")}
                  required
                >
                  <option value="">{t("form.selectBranch")}</option>
                  <option value="Cyber Law">{t("show.cyber")}</option>
                  <option value="Business Law">{t("opt.business")}</option>
                </select>
                {errors.branch && (
                  <p className="mt-1 text-xs text-red-600">{t(errors.branch)}</p>
                )}
              </div>
            )}

            {/* Hidden branch fields for LLB and Diploma (auto-submitted) */}
            {(formData.course === "LLB" ||
              formData.course === "Diploma in Cyber Law") && (
              <input type="hidden" name="branch" value={formData.branch} />
            )}

            {/* 6. CET Score — LLB only, MH-CET Law does not apply to LLM/Diploma */}
            {formData.course === "LLB" && (
              <div>
                <label
                  htmlFor="cetScore"
                  className="block text-sm font-medium text-gray-700"
                >
                  {t("form.cet")} <span className="text-gray-400">{t("form.optional")}</span>
                </label>
                <input
                  type="number"
                  id="cetScore"
                  name="cetScore"
                  value={formData.cetScore}
                  onChange={handleChange}
                  placeholder={t("form.cetPh")}
                  min={0}
                  className={inputClass("cetScore")}
                />
              </div>
            )}

            {/* 7. Category (optional) */}
            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-gray-700"
              >
                {t("form.category")} <span className="text-gray-400">{t("form.optional")}</span>
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={inputClass("category")}
              >
                <option value="">{t("form.selectCategory")}</option>
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {t(`cat.${cat}`)}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`t-press t-focus inline-flex justify-center py-2.5 px-6 border border-transparent text-sm font-semibold rounded-lg text-white ${isSubmitting ? "bg-slate-400 cursor-not-allowed" : "bg-navy-900 hover:bg-navy-800"}`}
              >
                {t(isSubmitting ? "form.sending" : "form.send")}
              </button>
            </div>

            {submitStatus === "success" && (
              <div className="text-center text-green-600 bg-green-50 p-4 rounded-md border border-green-200 animate-fade-in">
                <svg
                  className="w-6 h-6 inline mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {t("form.success")}
              </div>
            )}
            {submitStatus === "error" && (
              <div className="text-center text-red-600 bg-red-50 p-4 rounded-md border border-red-200 animate-fade-in">
                <svg
                  className="w-6 h-6 inline mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                {t("form.fix")}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}