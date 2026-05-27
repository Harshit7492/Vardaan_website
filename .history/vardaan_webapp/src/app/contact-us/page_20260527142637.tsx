"use client";

import React, { useState, useRef } from "react";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxE3MjGW5MKlvD5YicgSaXv_SGofS59tKNromUmUxd3x4BbPVxcBLAdvFCqKVTVP0Cn/exec";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;
type Status = "idle" | "loading" | "success" | "error";

const SUBJECTS = [
  "Product Enquiry",
  "Bulk / Corporate Order",
  "Technical Support",
  "Partnership / Dealer",
  "Pricing & Quotation",
  "Other",
];

function validate(form: FormState): Errors {
  const errors: Errors = {};

  if (!form.fullName.trim()) {
    errors.fullName = "Full name is required.";
  } else if (form.fullName.trim().length < 3) {
    errors.fullName = "Name must be at least 3 characters.";
  } else if (!/^[a-zA-Z\s'.]+$/.test(form.fullName.trim())) {
    errors.fullName = "Name can only contain letters and spaces.";
  }

  if (!form.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!form.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  if (!form.subject) {
    errors.subject = "Please select a subject.";
  }

  if (!form.message.trim()) {
    errors.message = "Message is required.";
  } else if (form.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (form.message.trim().length > 1000) {
    errors.message = "Message cannot exceed 1000 characters.";
  }

  return errors;
}

function InputField({
  label,
  id,
  error,
  touched,
  children,
  required,
}: {
  label: string;
  id: string;
  error?: string;
  touched?: boolean;
  children: React.ReactNode;
  required?: boolean;
}) {
  const showError = touched && error;
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="text-xs font-bold uppercase tracking-widest text-[#212261]"
      >
        {label}
        {required && <span className="text-[#0da89e] ml-0.5">*</span>}
      </label>
      {children}
      <div className="min-h-[16px]">
        {showError && (
          <p className="text-xs text-red-500 flex items-center gap-1">
            <span>⚠</span> {error}
          </p>
        )}
      </div>
    </div>
  );
}

const inputClass = (touched: boolean | undefined, error: string | undefined) =>
  `w-full px-4 py-3 text-sm rounded-lg border-2 bg-white text-gray-800 outline-none transition-all duration-200 placeholder:text-gray-400
  ${
    touched && error
      ? "border-red-400 focus:border-red-500 bg-red-50"
      : touched && !error
      ? "border-[#0da89e] focus:border-[#0da89e]"
      : "border-gray-200 focus:border-[#212261]"
  }`;

export default function ContactUsPage() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;

  const handleBlur = (field: keyof FormState) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (!touched[field]) setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Touch all fields to show all errors
    setTouched({ fullName: true, email: true, phone: true, subject: true, message: true });
    if (!isValid) return;

    setStatus("loading");
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
        }),
      });
      setStatus("success");
      setTimeout(() => {
        setStatus("idle");
        setForm({ fullName: "", email: "", phone: "", subject: "", message: "" });
        setTouched({});
      }, 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">

      {/* Background decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white opacity-5" />
        <div className="absolute -bottom-24 -right-24 w-[30rem] h-[30rem] rounded-full bg-white opacity-5" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-[#0da89e] opacity-10" />
      </div>

      <div className="relative max-w-6xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Top accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#0da89e] via-[#212261] to-[#0da89e]" />

        <div className="grid grid-cols-1 lg:grid-cols-12">

          {/* ── LEFT PANEL ── */}
          <div className="lg:col-span-5 bg-[#212261] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">

            {/* Decorative circle */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-white opacity-5" />
            <div className="absolute top-10 -right-10 w-40 h-40 rounded-full bg-[#0da89e] opacity-10" />

            <div className="relative z-10">
              {/* Logo / Brand */}
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#0da89e] animate-pulse" />
                  <span className="text-xs font-semibold tracking-widest text-[#0da89e] uppercase">We're here to help</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">
                  Get In <span className="text-[#0da89e]">Touch</span>
                </h1>
                <p className="text-white/60 text-sm mt-3 leading-relaxed max-w-xs">
                  Have a question or need a quote? Our team at Vardaan Electronics is ready to assist you.
                </p>
              </div>

              {/* Contact cards */}
              <div className="space-y-4 mt-8">
                {[
                  {
                    icon: "📍",
                    label: "Address",
                    value: "A-184, Sector 63, Noida\nUttar Pradesh, 201301, India",
                    href: null,
                    accent: "#0da89e",
                  },
                  {
                    icon: "📞",
                    label: "Phone",
                    value: "+91-9971598932",
                    href: "tel:+919971598932",
                    accent: "#fff",
                  },
                  {
                    icon: "📧",
                    label: "Email",
                    value: "info@vardaanindustries.in",
                    href: "mailto:info@vardaanindustries.in",
                    accent: "#0da89e",
                  },
                  {
                    icon: "🌐",
                    label: "Website",
                    value: "www.vardaanindustries.com",
                    href: "https://www.vardaanindustries.com",
                    accent: "#fff",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                  >
                    <div className="text-xl flex-shrink-0 mt-0.5">{item.icon}</div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="text-sm text-white/80 hover:text-[#0da89e] transition-colors leading-relaxed"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm text-white/80 leading-relaxed whitespace-pre-line">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map embed */}
            <div className="relative z-10 mt-8 rounded-2xl overflow-hidden border-2 border-white/10 shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2829901667606!2d77.37559407550037!3d28.621279475670864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef40a16efab9%3A0x8ff606bb0545b36f!2sVardaan%20Electronics%20Industries%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1752839118506!5m2!1sen!2sin"
                width="100%"
                height="180"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* ── RIGHT PANEL — FORM ── */}
          <div className="lg:col-span-7 p-8 sm:p-10">

            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#212261] tracking-tight">
                Send an Enquiry
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                Fill in the details below and we'll get back to you within 24–48 hours.
              </p>
              {/* Progress dots */}
              <div className="flex items-center gap-1.5 mt-4">
                {(["fullName", "email", "phone", "subject", "message"] as (keyof FormState)[]).map((f) => (
                  <div
                    key={f}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      touched[f] && !errors[f]
                        ? "bg-[#0da89e] w-8"
                        : touched[f] && errors[f]
                        ? "bg-red-400 w-4"
                        : "bg-gray-200 w-4"
                    }`}
                  />
                ))}
                <span className="ml-2 text-xs text-gray-400">
                  {Object.values(touched).filter(Boolean).length === 0
                    ? "Start filling the form"
                    : isValid && Object.keys(touched).length === 5
                    ? "✓ Ready to submit"
                    : `${Object.keys(errors).length} field(s) need attention`}
                </span>
              </div>
            </div>

            {/* Success / Error banners */}
            {status === "success" && (
              <div className="mb-6 flex items-start gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 px-5 py-4 rounded-xl text-sm">
                <span className="text-xl">✅</span>
                <div>
                  <p className="font-bold">Enquiry submitted successfully!</p>
                  <p className="text-emerald-600 text-xs mt-0.5">
                    A confirmation email has been sent to <strong>{form.email || "your inbox"}</strong>. We'll respond within 24–48 hours.
                  </p>
                </div>
              </div>
            )}
            {status === "error" && (
              <div className="mb-6 flex items-start gap-3 bg-red-50 border border-red-200 text-red-600 px-5 py-4 rounded-xl text-sm">
                <span className="text-xl">❌</span>
                <div>
                  <p className="font-bold">Submission failed</p>
                  <p className="text-xs mt-0.5">Please try again or email us directly at info@vardaanindustries.in</p>
                </div>
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">

                {/* Full Name */}
                <div className="sm:col-span-2 lg:col-span-1">
                  <InputField label="Full Name" id="fullName" error={errors.fullName} touched={touched.fullName} required>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="e.g. Rajesh Kumar"
                      value={form.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      onBlur={() => handleBlur("fullName")}
                      className={inputClass(touched.fullName, errors.fullName)}
                      autoComplete="name"
                    />
                  </InputField>
                </div>

                {/* Email */}
                <div className="sm:col-span-2 lg:col-span-1">
                  <InputField label="Email Address" id="email" error={errors.email} touched={touched.email} required>
                    <input
                      id="email"
                      type="email"
                      placeholder="e.g. rajesh@company.com"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                      className={inputClass(touched.email, errors.email)}
                      autoComplete="email"
                    />
                  </InputField>
                </div>

                {/* Phone */}
                <div className="sm:col-span-2 lg:col-span-1">
                  <InputField label="Phone Number" id="phone" error={errors.phone} touched={touched.phone} required>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-semibold select-none">
                        +91
                      </span>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="9876543210"
                        value={form.phone}
                        onChange={(e) =>
                          handleChange("phone", e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        onBlur={() => handleBlur("phone")}
                        className={`${inputClass(touched.phone, errors.phone)} pl-12`}
                        maxLength={10}
                        autoComplete="tel"
                      />
                    </div>
                  </InputField>
                </div>

                {/* Subject */}
                <div className="sm:col-span-2 lg:col-span-1">
                  <InputField label="Subject" id="subject" error={errors.subject} touched={touched.subject} required>
                    <select
                      id="subject"
                      value={form.subject}
                      onChange={(e) => handleChange("subject", e.target.value)}
                      onBlur={() => handleBlur("subject")}
                      className={`${inputClass(touched.subject, errors.subject)} appearance-none cursor-pointer`}
                    >
                      <option value="">Select a subject…</option>
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </InputField>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <InputField label="Message" id="message" error={errors.message} touched={touched.message} required>
                    <div className="relative">
                      <textarea
                        id="message"
                        rows={5}
                        placeholder="Describe your enquiry in detail…"
                        value={form.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        onBlur={() => handleBlur("message")}
                        className={`${inputClass(touched.message, errors.message)} resize-none`}
                        maxLength={1000}
                      />
                      <span
                        className={`absolute bottom-3 right-3 text-xs ${
                          form.message.length > 900 ? "text-red-400" : "text-gray-300"
                        }`}
                      >
                        {form.message.length}/1000
                      </span>
                    </div>
                  </InputField>
                </div>

              </div>

              {/* Required note */}
              <p className="text-xs text-gray-400 mt-1 mb-5">
                <span className="text-[#0da89e] font-bold">*</span> All fields are required.
              </p>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className={`
                  w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 relative overflow-hidden
                  ${status === "loading" || status === "success"
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-[#212261] hover:bg-[#0da89e] text-white cursor-pointer shadow-lg hover:shadow-[#0da89e]/30 hover:shadow-xl active:scale-[0.98]"
                  }
                `}
              >
                {status === "loading" && (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Sending your enquiry…
                  </span>
                )}
                {status === "success" && "✓ Enquiry Sent!"}
                {status === "error" && "❌ Failed — Try Again"}
                {status === "idle" && "Send Enquiry →"}
              </button>

              <p className="text-center text-xs text-gray-400 mt-4">
                🔒 Your information is secure and will never be shared.
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}