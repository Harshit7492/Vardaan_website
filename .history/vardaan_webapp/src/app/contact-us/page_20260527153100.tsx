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
  const [submitted, setSubmitted] = useState(false);
import React, { useState } from "react";

const [errors, setErrors] = useState<any>({});

const validate = () => {
  const newErrors: any = {};

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formState.email)) {
    newErrors.email = "Please enter a valid email address";
  }

  // Phone validation (10 digits)
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(formState.phone)) {
    newErrors.phone = "Phone number must be exactly 10 digits";
  }

  // Subject limit
  if (formState.subject.length > 80) {
    newErrors.subject = "Subject cannot exceed 80 characters";
  }

  // Message limit
  if (formState.message.length > 500) {
    newErrors.message = "Message cannot exceed 500 characters";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};


  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validate()) return;

  try {
    setSubmitted(true);

     await fetch(
      "https://script.google.com/macros/s/AKfycbxE3MjGW5MKlvD5YicgSaXv_SGofS59tKNromUmUxd3x4BbPVxcBLAdvFCqKVTVP0Cn/exec",
      {
        method: "POST",
        mode: "no-cors", // Required for Apps Script
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      }
    );

    // const result = await response.json();

    // console.log("Success:", result);

    // Reset Form
    setFormState({
      fullname: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);

  } catch (error) {
    console.error("Error submitting form:", error);
    setSubmitted(false);
    alert("Something went wrong!");
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
      <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl p-6 sm:p-10 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Side: Contact Information & Form */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-extrabold text-[#212261] tracking-tight mb-2 border-l-4 border-[#0da89e] pl-3 uppercase">
                Contact Us
              </h2>
              <p className="text-sm text-gray-500 mb-8">Get in touch with our team for questions or inquiries.</p>

              {/* Info Rows */}
              <div className="space-y-6 text-sm text-gray-700">
                <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
                  <span className="text-lg mt-0.5">📍</span>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-0.5">Address</h4>
                    <p className="leading-relaxed">
                      Vardaan Electronics Industries Pvt. Ltd.<br />
                      A-184, Sector 63, Noida,<br />
                      Uttar Pradesh, 201301, India
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#212261]">
                  <span className="text-lg">📞</span>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-0.5">Phone</h4>
                    <a href="tel:+919971598932" className="hover:underline hover:text-[#0da89e] transition-colors">
                      +91-9971598932
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
                  <span className="text-lg">📧</span>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-0.5">Email</h4>
                    <a href="mailto:info@vardaanindustries.in" className="hover:underline hover:text-[#0da89e] transition-colors">
                      info@vardaanindustries.in
                    </a>
                  </div>
                </div>

               
              </div>
            </div>

            {/* Quick Contact Form */}
            <form onSubmit={handleSubmit} className="mt-10 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-inner">
  <h3 className="text-base font-bold text-[#212261] mb-4">
    Send a Quick Message
  </h3>

  <div className="space-y-3">

    <input
      type="text"
      placeholder="Your Full Name"
      value={formState.fullname}
      onChange={(e) => setFormState({ ...formState, fullname: e.target.value })}
      required
      className="w-full text-xs sm:text-sm px-3 py-2 border rounded-lg"
    />

    <div>
      <input
        type="email"
        placeholder="Your Email Address"
        value={formState.email}
        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
        required
        className="w-full text-xs sm:text-sm px-3 py-2 border rounded-lg"
      />
      {errors.email && (
        <p className="text-red-500 text-xs mt-1">{errors.email}</p>
      )}
    </div>

    <div>
      <input
        type="tel"
        placeholder="Your Phone Number (10 digits)"
        value={formState.phone}
        onChange={(e) =>
          setFormState({ ...formState, phone: e.target.value.replace(/\D/g, "") })
        }
        maxLength={10}
        required
        className="w-full text-xs sm:text-sm px-3 py-2 border rounded-lg"
      />
      {errors.phone && (
        <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
      )}
    </div>

    <div>
      <input
        type="text"
        placeholder="Subject (max 80 characters)"
        value={formState.subject}
        onChange={(e) =>
          setFormState({
            ...formState,
            subject: e.target.value.slice(0, 80),
          })
        }
        required
        className="w-full text-xs sm:text-sm px-3 py-2 border rounded-lg"
      />
      <p className="text-xs text-gray-500 text-right">
        {formState.subject.length}/80
      </p>
      {errors.subject && (
        <p className="text-red-500 text-xs">{errors.subject}</p>
      )}
    </div>

    <div>
      <textarea
        placeholder="Your Message (max 500 characters)"
        rows={3}
        value={formState.message}
        onChange={(e) =>
          setFormState({
            ...formState,
            message: e.target.value.slice(0, 500),
          })
        }
        required
        className="w-full text-xs sm:text-sm px-3 py-2 border rounded-lg resize-none"
      />
      <p className="text-xs text-gray-500 text-right">
        {formState.message.length}/500
      </p>
      {errors.message && (
        <p className="text-red-500 text-xs">{errors.message}</p>
      )}
    </div>

    <button
      type="submit"
      className="w-full py-2 bg-[#212261] hover:bg-[#0da89e] text-white text-xs sm:text-sm font-bold rounded-lg"
    >
      Send Inquiry
    </button>
  </div>
</form>
          </div>

          {/* Right Side: Map */}
          <div className="col-span-1 lg:col-span-7 flex flex-col">
            <div className="w-full h-full min-h-[300px] sm:min-h-[450px] lg:min-h-0 rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2829901667606!2d77.37559407550037!3d28.621279475670864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef40a16efab9%3A0x8ff606bb0545b36f!2sVardaan%20Electronics%20Industries%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1752839118506!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[300px] sm:min-h-[450px]"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
