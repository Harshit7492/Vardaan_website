"use client";

import React, { useState } from "react";

const JOBS = [
  {
    title: "Embedded Systems Engineer",
    dept: "R&D / Engineering",
    loc: "Noida, UP",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLScGSzJOtyRl1tAv7oBQzhf1aBiD0M0EdqLH2c3wD2vkb83TBQ/viewform",
  },
  {
    title: "Frontend Web Developer",
    dept: "IT / Product Development",
    loc: "Noida, UP",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLScGSzJOtyRl1tAv7oBQzhf1aBiD0M0EdqLH2c3wD2vkb83TBQ/viewform",
  },
];

export default function CareerPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    currentRole: "",
    experience: "",
    skills: "",
    summary: "",
    salary: "",
    noticePeriod: "",
    preference: "",
    resume: null as File | null,
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate resume submission
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
      setTimeout(() => {
        setDone(false);
        setForm({ name: "", email: "", phone: "", location: "", currentRole: "", experience: "", skills: "", summary: "", salary: "", noticePeriod: "", preference: "", resume: null });
      }, 3000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-2xl p-8 sm:p-12">
        
        {/* Title */}
        <div className="relative mb-10 pb-4 border-b border-gray-100">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212261] tracking-tight uppercase border-l-4 border-[#0da89e] pl-4">
            Career Opportunities
          </h2>
          <p className="text-xs text-gray-400 mt-1 pl-4">Join our team of technology innovators</p>
        </div>

        {/* Intro */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify mb-8">
          Vardaan Electronics Industries Pvt. Ltd. is continually looking for creative, energetic, and highly analytical minds to join our R&amp;D and production units in Noida. If you are passionate about embedded electronics, rolling stock systems, and structural hardware engineering, check our job listings below.
        </p>

        {/* Current Job Openings Table */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-[#212261] mb-4 border-l-4 border-[#0da89e] pl-3">
            Current Job Openings
          </h3>
          <div className="overflow-hidden border border-gray-200 rounded-xl shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#212261] text-white text-xs sm:text-sm">
                    <th className="p-4 font-bold">Position</th>
                    <th className="p-4 font-bold">Department</th>
                    <th className="p-4 font-bold">Location</th>
                    <th className="p-4 font-bold text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-gray-50 text-gray-700 text-xs sm:text-sm">
                  {JOBS.map((job) => (
                    <tr key={job.title} className="hover:bg-gray-100 transition-colors">
                      <td className="p-4 font-semibold text-gray-900">{job.title}</td>
                      <td className="p-4">{job.dept}</td>
                      <td className="p-4">{job.loc}</td>
                      <td className="p-4 text-center">
                        <a
                          href={job.applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block px-4 py-1.5 bg-[#0da89e] text-white font-bold rounded-lg hover:bg-[#212261] transition-colors shadow-sm"
                        >
                          Apply Now
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Resume Submission Section */}
        <div className=" rounded-2xl p-6 sm:p-8 border border-gray-100 ">
          <h3 className="text-xl font-bold text-[#212261] mb-2">Submit Your Resume</h3>
          <p className="text-xs sm:text-sm text-gray-500 mb-6">
            Don't see a vacancy matching your profile? Submit your resume to our general talent pool.
          </p>

        <form
  onSubmit={validateSubmit(handleFormSubmit)}
  className="mt-10 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-inner"
>
  <h3 className="text-base font-bold text-[#212261] mb-4">
    Send a Quick Message
  </h3>

  <div className="space-y-3">

    {/* Full Name */}
    <div>
      <label>
        Full Name <span className="text-red-500">*</span>
      </label>

      <input
        type="text"
        placeholder="Your Full Name"
        value={formState.fullname}
        {...register("fullname", {
          required: "Full name is required",
          pattern: {
            value: /^[A-Za-z\s]+$/,
            message: "Only letters allowed",
          },
          minLength: {
            value: 3,
            message: "Minimum 3 characters",
          },
        })}
        onChange={(e) =>
          setFormState({
            ...formState,
            fullname: e.target.value,
          })
        }
        className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
      />

      {errors.fullname && (
        <p className="text-red-500 text-sm">{errors.fullname.message}</p>
      )}
    </div>

    {/* Email */}
    <div>
      <label>
        Email Address <span className="text-red-500">*</span>
      </label>

      <input
        type="email"
        placeholder="Your Email Address"
        value={formState.email}
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^\S+@\S+$/i,
            message: "Invalid email",
          },
        })}
        onChange={(e) =>
          setFormState({
            ...formState,
            email: e.target.value,
          })
        }
        className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
      />

      {errors.email && (
        <p className="text-red-500 text-sm">{errors.email.message}</p>
      )}
    </div>

    {/* Phone */}
    <div>
      <label>
        Phone Number <span className="text-red-500">*</span>
      </label>

      <input
        type="tel"
        placeholder="Your Phone Number"
        value={formState.phone}
        {...register("phone", {
          required: "Phone number is required",
          pattern: {
            value: /^[0-9]{10}$/,
            message: "Enter valid 10 digit number",
          },
        })}
        onChange={(e) =>
          setFormState({
            ...formState,
            phone: e.target.value,
          })
        }
        className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
      />

      {errors.phone && (
        <p className="text-red-500 text-sm">{errors.phone.message}</p>
      )}
    </div>

    {/* Subject */}
    <div>
      <label>
        Subject <span className="text-red-500">*</span>
      </label>

      <input
        type="text"
        placeholder="Subject"
        value={formState.subject}
        {...register("subject", {
          required: "Subject is required",
          minLength: {
            value: 5,
            message: "Minimum 5 characters",
          },
        })}
        onChange={(e) =>
          setFormState({
            ...formState,
            subject: e.target.value,
          })
        }
        className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
      />

      {errors.subject && (
        <p className="text-red-500 text-sm">{errors.subject.message}</p>
      )}
    </div>

    {/* Message */}
    <div>
      <label>
        Message <span className="text-red-500">*</span>
      </label>

      <textarea
        placeholder="Your Message"
        rows={3}
        value={formState.message}
        onChange={(e) =>
          setFormState({
            ...formState,
            message: e.target.value,
          })
        }
        className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black resize-none"
      />

      {errors.message && (
        <p className="text-red-500 text-sm">{errors.message.message}</p>
      )}
    </div>

    <button
      type="submit"
      disabled={submitted}
      className="w-full py-2 bg-[#212261] hover:bg-[#0da89e] text-white text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer disabled:bg-gray-400"
    >
      {submitted ? "✓ Sent Successfully" : "Send Inquiry"}
    </button>

  </div>
</form>
        </div>

      </div>
    </div>
  );
}
