"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";

const JOBS = [
  {
    title: "Embedded Systems Engineer",
    dept: "R&D / Engineering",
    loc: "Noida, UP",
    type: "Full-time",
    applyUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScGSzJOtyRl1tAv7oBQzhf1aBiD0M0EdqLH2c3wD2vkb83TBQ/viewform",
  },
  {
    title: "Frontend Web Developer",
    dept: "IT / Product Development",
    loc: "Noida, UP",
    type: "Full-time",
    applyUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScGSzJOtyRl1tAv7oBQzhf1aBiD0M0EdqLH2c3wD2vkb83TBQ/viewform",
  },
];

type FormData = {
  fullname: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const POSITIONS = [
  "Embedded Systems Engineer",
  "Frontend Web Developer",
  "Other / General Application",
];

export default function CareerPage() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, touchedFields },
  } = useForm<FormData>({ mode: "onTouched" });

  const messageValue = watch("message", "");

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    setSubmitError(false);
    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbxE3MjGW5MKlvD5YicgSaXv_SGofS59tKNromUmUxd3x4BbPVxcBLAdvFCqKVTVP0Cn/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );
      reset();
      setDone(true);
      setTimeout(() => setDone(false), 4000);
    } catch (err) {
      console.error(err);
      setSubmitError(true);
      setTimeout(() => setSubmitError(false), 4000);
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass = (hasError: boolean, isTouched: boolean) =>
    `w-full px-4 py-3 text-sm text-gray-800 rounded-lg border-2 bg-white outline-none transition-all duration-200 placeholder:text-gray-400
    ${hasError
      ? "border-red-400 focus:border-red-500 bg-red-50"
      : isTouched && !hasError
      ? "border-[#0da89e] focus:border-[#0da89e]"
      : "border-gray-200 focus:border-[#212261]"
    }`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">

      {/* Decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white opacity-5" />
        <div className="absolute -bottom-32 -right-32 w-[32rem] h-[32rem] rounded-full bg-white opacity-5" />
      </div>

      <div className="relative max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Top accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#0da89e] via-[#212261] to-[#0da89e]" />

        <div className="p-8 sm:p-12">

          {/* ── PAGE HEADER ── */}
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 bg-[#0da89e]/10 px-4 py-1.5 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-[#0da89e] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#0da89e]">
                We're Hiring
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#212261] tracking-tight border-l-4 border-[#0da89e] pl-4">
              Career Opportunities
            </h1>
            <p className="text-gray-500 text-sm mt-2 pl-4">
              Join our team of technology innovators at Vardaan Electronics Industries
            </p>
          </div>

          {/* ── ABOUT ── */}
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-10 max-w-3xl">
            Vardaan Electronics Industries Pvt. Ltd. is continually looking for
            creative, energetic, and highly analytical minds to join our R&D and
            production units in Noida. We offer a dynamic work environment where
            innovation and excellence are always encouraged.
          </p>

          {/* ── JOB OPENINGS ── */}
          <div className="mb-12">
            <h2 className="text-xl font-extrabold text-[#212261] mb-5 border-l-4 border-[#0da89e] pl-3">
              Current Openings
            </h2>

            {/* Desktop table */}
            <div className="hidden sm:block rounded-xl overflow-hidden border border-gray-100 shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#212261] text-white text-left">
                    <th className="px-5 py-4 font-semibold text-xs uppercase tracking-wider">Position</th>
                    <th className="px-5 py-4 font-semibold text-xs uppercase tracking-wider">Department</th>
                    <th className="px-5 py-4 font-semibold text-xs uppercase tracking-wider">Location</th>
                    <th className="px-5 py-4 font-semibold text-xs uppercase tracking-wider">Type</th>
                    <th className="px-5 py-4 font-semibold text-xs uppercase tracking-wider text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {JOBS.map((job, i) => (
                    <tr
                      key={job.title}
                      className={`${i % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-[#0da89e]/5 transition-colors`}
                    >
                      <td className="px-5 py-4 font-semibold text-[#212261] text-sm">{job.title}</td>
                      <td className="px-5 py-4 text-gray-600 text-sm">{job.dept}</td>
                      <td className="px-5 py-4 text-gray-600 text-sm">
                        <span className="flex items-center gap-1">
                          <span className="text-[#0da89e]">📍</span> {job.loc}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="bg-[#0da89e]/10 text-[#0da89e] text-xs font-bold px-3 py-1 rounded-full">
                          {job.type}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <a
                          href={job.applyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block bg-[#212261] hover:bg-[#0da89e] text-white text-xs font-bold px-5 py-2 rounded-lg transition-colors duration-200"
                        >
                          Apply Now
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="sm:hidden space-y-4">
              {JOBS.map((job) => (
                <div
                  key={job.title}
                  className="border border-gray-100 rounded-xl p-5 shadow-sm bg-white"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-[#212261] text-base leading-snug">{job.title}</h3>
                    <span className="bg-[#0da89e]/10 text-[#0da89e] text-xs font-bold px-2.5 py-1 rounded-full ml-2 flex-shrink-0">
                      {job.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1">{job.dept}</p>
                  <p className="text-sm text-gray-500 mb-4">📍 {job.loc}</p>
                  <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-center bg-[#212261] hover:bg-[#0da89e] text-white text-sm font-bold px-4 py-2.5 rounded-lg transition-colors duration-200"
                  >
                    Apply Now →
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* ── RESUME FORM ── */}
          <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">

            {/* Form header */}
            <div className="bg-[#212261] px-8 py-6">
              <h2 className="text-xl font-extrabold text-white tracking-tight">
                Submit Your Resume
              </h2>
              <p className="text-white/60 text-sm mt-1">
                Can't find the right role? Drop us your details and we'll reach out when something fits.
              </p>
            </div>

            <div className="bg-gray-50 p-8">

              {/* Success banner */}
              {done && (
                <div className="mb-6 flex items-start gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 px-5 py-4 rounded-xl text-sm">
                  <span className="text-xl">✅</span>
                  <div>
                    <p className="font-bold text-base">Application submitted!</p>
                    <p className="text-emerald-600 text-xs mt-0.5">
                      Thank you for your interest. Our HR team will review your application and get back to you soon.
                    </p>
                  </div>
                </div>
              )}

              {/* Error banner */}
              {submitError && (
                <div className="mb-6 flex items-start gap-3 bg-red-50 border border-red-200 text-red-600 px-5 py-4 rounded-xl text-sm">
                  <span className="text-xl">❌</span>
                  <div>
                    <p className="font-bold">Submission failed</p>
                    <p className="text-xs mt-0.5">Please try again or email us at info@vardaanindustries.in</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">

                  {/* Full Name */}
                  <div className="flex flex-col gap-1 mb-1">
                    <label htmlFor="fullname" className="text-xs font-bold uppercase tracking-widest text-[#212261]">
                      Full Name <span className="text-[#0da89e]">*</span>
                    </label>
                    <input
                      id="fullname"
                      type="text"
                      placeholder="e.g. Rajesh Kumar"
                      autoComplete="name"
                      {...register("fullname", {
                        required: "Full name is required",
                        minLength: { value: 3, message: "Name must be at least 3 characters" },
                        pattern: { value: /^[a-zA-Z\s'.]+$/, message: "Only letters and spaces allowed" },
                      })}
                      className={fieldClass(!!errors.fullname, !!touchedFields.fullname)}
                    />
                    <div className="min-h-[18px]">
                      {errors.fullname && (
                        <p className="text-xs text-red-500 flex items-center gap-1">
                          <span>⚠</span> {errors.fullname.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1 mb-1">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-[#212261]">
                      Email Address <span className="text-[#0da89e]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="e.g. rajesh@company.com"
                      autoComplete="email"
                      {...register("email", {
                        required: "Email address is required",
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                      })}
                      className={fieldClass(!!errors.email, !!touchedFields.email)}
                    />
                    <div className="min-h-[18px]">
                      {errors.email && (
                        <p className="text-xs text-red-500 flex items-center gap-1">
                          <span>⚠</span> {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1 mb-1">
                    <label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-[#212261]">
                      Phone Number <span className="text-[#0da89e]">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-semibold select-none pointer-events-none">
                        +91
                      </span>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="9876543210"
                        autoComplete="tel"
                        maxLength={10}
                        {...register("phone", {
                          required: "Phone number is required",
                          pattern: { value: /^[6-9]\d{9}$/, message: "Enter a valid 10-digit Indian mobile number" },
                        })}
                        className={`${fieldClass(!!errors.phone, !!touchedFields.phone)} pl-12`}
                      />
                    </div>
                    <div className="min-h-[18px]">
                      {errors.phone && (
                        <p className="text-xs text-red-500 flex items-center gap-1">
                          <span>⚠</span> {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject / Position */}
                  <div className="flex flex-col gap-1 mb-1">
                    <label htmlFor="subject" className="text-xs font-bold uppercase tracking-widest text-[#212261]">
                      Position Applying For <span className="text-[#0da89e]">*</span>
                    </label>
                    <select
                      id="subject"
                      {...register("subject", { required: "Please select a position" })}
                      className={`${fieldClass(!!errors.subject, !!touchedFields.subject)} appearance-none cursor-pointer`}
                    >
                      <option value="">Select a position…</option>
                      {POSITIONS.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                    <div className="min-h-[18px]">
                      {errors.subject && (
                        <p className="text-xs text-red-500 flex items-center gap-1">
                          <span>⚠</span> {errors.subject.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="sm:col-span-2 flex flex-col gap-1 mb-1">
                    <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-[#212261]">
                      Cover Message <span className="text-[#0da89e]">*</span>
                    </label>
                    <div className="relative">
                      <textarea
                        id="message"
                        rows={5}
                        placeholder="Briefly describe your experience, skills, and why you want to join Vardaan…"
                        maxLength={1000}
                        {...register("message", {
                          required: "Please write a brief message",
                          minLength: { value: 10, message: "Message must be at least 10 characters" },
                          maxLength: { value: 1000, message: "Message cannot exceed 1000 characters" },
                        })}
                        className={`${fieldClass(!!errors.message, !!touchedFields.message)} resize-none`}
                      />
                      <span
                        className={`absolute bottom-3 right-3 text-xs select-none ${
                          (messageValue?.length ?? 0) > 900 ? "text-red-400" : "text-gray-300"
                        }`}
                      >
                        {messageValue?.length ?? 0}/1000
                      </span>
                    </div>
                    <div className="min-h-[18px]">
                      {errors.message && (
                        <p className="text-xs text-red-500 flex items-center gap-1">
                          <span>⚠</span> {errors.message.message}
                        </p>
                      )}
                    </div>
                  </div>

                </div>

                <p className="text-xs text-gray-400 mt-1 mb-5">
                  <span className="text-[#0da89e] font-bold">*</span> All fields are required.
                </p>

                <button
                  type="submit"
                  disabled={submitting || done}
                  className={`
                    w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-300
                    ${submitting || done
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-[#212261] hover:bg-[#0da89e] text-white cursor-pointer shadow-lg hover:shadow-xl active:scale-[0.98]"
                    }
                  `}
                >
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Submitting Application…
                    </span>
                  ) : done ? "✓ Application Submitted!" : "Submit Application →"}
                </button>

                <p className="text-center text-xs text-gray-400 mt-4">
                  🔒 Your information is secure and used only for recruitment purposes.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}