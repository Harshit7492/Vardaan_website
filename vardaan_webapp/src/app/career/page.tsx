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
        setForm({ name: "", email: "", phone: "", resume: null });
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
        <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-inner">
          <h3 className="text-xl font-bold text-[#212261] mb-2">Submit Your Resume</h3>
          <p className="text-xs sm:text-sm text-gray-500 mb-6">
            Don't see a vacancy matching your profile? Submit your resume to our general talent pool.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full text-xs sm:text-sm px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="w-full text-xs sm:text-sm px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
                className="w-full text-xs sm:text-sm px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
              />
              <div className="relative">
                <input
                  type="file"
                  onChange={(e) => setForm({ ...form, resume: e.target.files ? e.target.files[0] : null })}
                  required
                  className="w-full text-xs sm:text-sm px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-gray-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || done}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#212261] hover:bg-[#0da89e] text-white text-sm font-bold rounded-lg transition-colors cursor-pointer disabled:bg-gray-400 shadow-md"
            >
              {submitting ? "Uploading..." : done ? "✓ Submitted" : "Submit Application"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
