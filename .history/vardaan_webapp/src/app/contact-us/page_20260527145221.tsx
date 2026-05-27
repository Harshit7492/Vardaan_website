"use client";

import React, { useState } from "react";

export default function ContactUsPage() {
  const [formState, setFormState] = useState({
    fullname: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const reset = () => {
    setFormState({
      fullname: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      fullname: formState.fullname,
      email: formState.email,
      phone: formState.phone,
      subject: formState.subject,
      message: formState.message,
    };

    try {
      setLoading(true);

      const res = await fetch(
        process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL as string,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (!res.ok) throw new Error("Failed to submit");

      setSuccess(true);
      reset();

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
      <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl p-6 sm:p-10 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

          {/* LEFT SIDE */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-between">

            {/* FORM */}
            <form
              onSubmit={onSubmit}
              className="mt-10 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-inner"
            >
              <h3 className="text-base font-bold text-[#212261] mb-4">
                Send a Quick Message
              </h3>

              <div className="space-y-3">

                <input
                  type="text"
                  name="fullname"
                  placeholder="Your Full Name"
                  value={formState.fullname}
                  onChange={handleChange}
                  required
                  className="w-full text-sm px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#0da89e]"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email Address"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  className="w-full text-sm px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#0da89e]"
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={formState.phone}
                  onChange={handleChange}
                  className="w-full text-sm px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#0da89e]"
                />

                {/* ✅ SUBJECT FIELD ADDED */}
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formState.subject}
                  onChange={handleChange}
                  required
                  className="w-full text-sm px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#0da89e]"
                />

                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={3}
                  value={formState.message}
                  onChange={handleChange}
                  required
                  className="w-full text-sm px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#0da89e]"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2 bg-[#212261] hover:bg-[#0da89e] text-white font-bold rounded-lg disabled:bg-gray-400"
                >
                  {loading
                    ? "Sending..."
                    : success
                    ? "✓ Sent Successfully"
                    : "Send Inquiry"}
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT SIDE MAP (UNCHANGED) */}
          <div className="col-span-1 lg:col-span-7 flex flex-col">
            <div className="w-full h-full min-h-[300px] sm:min-h-[450px] rounded-2xl overflow-hidden shadow-lg border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2829901667606!2d77.37559407550037!3d28.621279475670864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef40a16efab9%3A0x8ff606bb0545b36f!2sVardaan%20Electronics%20Industries%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1752839118506!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                className="w-full h-full min-h-[300px]"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}