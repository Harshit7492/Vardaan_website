"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";

const JOBS = [
  {
    title: "Embedded Systems Engineer",
    dept: "R&D / Engineering",
    loc: "Noida, UP",
    applyUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScGSzJOtyRl1tAv7oBQzhf1aBiD0M0EdqLH2c3wD2vkb83TBQ/viewform",
  },
  {
    title: "Frontend Web Developer",
    dept: "IT / Product Development",
    loc: "Noida, UP",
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

export default function CareerPage() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);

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

      setTimeout(() => setDone(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-2xl p-8 sm:p-12">

        {/* Title */}
        <div className="relative mb-10 pb-4 border-b border-gray-100">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212261] tracking-tight uppercase border-l-4 border-[#0da89e] pl-4">
            Career Opportunities
          </h2>
          <p className="text-xs text-gray-400 mt-1 pl-4">
            Join our team of technology innovators
          </p>
        </div>

        {/* Intro */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify mb-8">
          Vardaan Electronics Industries Pvt. Ltd. is continually looking for
          creative, energetic, and highly analytical minds to join our R&D and
          production units in Noida.
        </p>

        {/* Jobs */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-[#212261] mb-4 border-l-4 border-[#0da89e] pl-3">
            Current Job Openings
          </h3>

          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#212261] text-white">
                <th className="p-4">Position</th>
                <th className="p-4">Department</th>
                <th className="p-4">Location</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {JOBS.map((job) => (
                <tr key={job.title} className="bg-gray-50">
                  <td className="p-4 font-semibold">{job.title}</td>
                  <td className="p-4">{job.dept}</td>
                  <td className="p-4">{job.loc}</td>
                  <td className="p-4">
                    <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600"
                    >
                      Apply
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-10 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-inner"
        >
          <h3 className="text-base font-bold text-[#212261] mb-4">
            Submit Resume
          </h3>

          <div className="space-y-3">

            {/* Full Name */}
            <div>
              <label>Full Name *</label>
              <input
                {...register("fullname", {
                  required: "Full name is required",
                  minLength: { value: 3, message: "Min 3 characters" },
                })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {errors.fullname && (
                <p className="text-red-500 text-sm">
                  {errors.fullname.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label>Email *</label>
              <input
                {...register("email", {
                  required: "Email is required",
                })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label>Phone *</label>
              <input
                {...register("phone", {
                  required: "Phone is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Enter valid 10 digit number",
                  },
                })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* Subject */}
            <div>
              <label>Subject *</label>
              <input
                {...register("subject", {
                  required: "Subject is required",
                })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {errors.subject && (
                <p className="text-red-500 text-sm">
                  {errors.subject.message}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label>Message *</label>
              <textarea
                {...register("message", {
                  required: "Message is required",
                })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {errors.message && (
                <p className="text-red-500 text-sm">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2 bg-[#212261] text-white rounded-lg"
            >
              {submitting
                ? "Sending..."
                : done
                ? "✓ Sent"
                : "Send Inquiry"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}