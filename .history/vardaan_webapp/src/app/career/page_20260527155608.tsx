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

         <form onSubmit={handleSubmit} className="space-y-5">

  {/* Basic Info */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <input
      type="text"
      placeholder="Full Name"
      value={form.name}
      onChange={(e) => setForm({ ...form, name: e.target.value })}
      required
      className="input"
    />

    <input
      type="email"
      placeholder="Email Address"
      value={form.email}
      onChange={(e) => setForm({ ...form, email: e.target.value })}
      required
      className="input"
    />
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <input
      type="tel"
      placeholder="Phone Number"
      value={form.phone}
      onChange={(e) => setForm({ ...form, phone: e.target.value })}
      required
      className="input"
    />

    <input
      type="text"
      placeholder="Current Location (City, Country)"
      value={form.location}
      onChange={(e) => setForm({ ...form, location: e.target.value })}
      className="input"
    />
  </div>

  {/* Professional Info */}
  <input
    type="text"
    placeholder="Current Job Title"
    value={form.currentRole}
    onChange={(e) => setForm({ ...form, currentRole: e.target.value })}
    className="input"
  />

  <input
    type="text"
    placeholder="Years of Experience (e.g. 2.5)"
    value={form.experience}
    onChange={(e) => setForm({ ...form, experience: e.target.value })}
    className="input"
  />

  <textarea
    placeholder="Key Skills (comma separated: React, Node.js, SQL...)"
    value={form.skills}
    onChange={(e) => setForm({ ...form, skills: e.target.value })}
    className="input h-24"
  />

  <textarea
    placeholder="Short Professional Summary"
    value={form.summary}
    onChange={(e) => setForm({ ...form, summary: e.target.value })}
    className="input h-28"
  />

  {/* Links */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <input
      type="url"
      placeholder="LinkedIn Profile URL"
      value={form.linkedin}
      onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
      className="input"
    />

    <input
      type="url"
      placeholder="GitHub / Portfolio URL"
      value={form.github}
      onChange={(e) => setForm({ ...form, github: e.target.value })}
      className="input"
    />
  </div>

  {/* Job Preferences */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <input
      type="text"
      placeholder="Expected Salary (LPA or range)"
      value={form.salary}
      onChange={(e) => setForm({ ...form, salary: e.target.value })}
      className="input"
    />

    <input
      type="text"
      placeholder="Notice Period (e.g. 30 days)"
      value={form.noticePeriod}
      onChange={(e) => setForm({ ...form, noticePeriod: e.target.value })}
      className="input"
    />
  </div>

  <input
    type="text"
    placeholder="Preferred Job Location / Remote / Hybrid"
    value={form.preference}
    onChange={(e) => setForm({ ...form, preference: e.target.value })}
    className="input"
  />

  {/* Resume Upload */}
  <input
    type="file"
    accept=".pdf,.doc,.docx"
    onChange={(e) =>
      setForm({ ...form, resume: e.target.files ? e.target.files[0] : null })
    }
    required
    className="input text-gray-500"
  />

  {/* Submit */}
  <button
    type="submit"
    disabled={submitting || done}
    className="w-full sm:w-auto px-6 py-2.5 bg-[#212261] hover:bg-[#0da89e] text-white text-sm font-bold rounded-lg transition-colors disabled:bg-gray-400"
  >
    {submitting ? "Submitting..." : done ? "✓ Submitted" : "Apply Now"}
  </button>
</form>
        </div>

      </div>
    </div>
  );
}
