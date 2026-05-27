// "use client";

// import React, { useState } from "react";

// export default function ContactUsPage() {
//   const [formState, setFormState] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Simulate API submission
//     setSubmitted(true);
//     setTimeout(() => {
//       setSubmitted(false);
//       setFormState({ name: "", email: "", phone: "", message: "" });
//     }, 3000);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
//       <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl p-6 sm:p-10 md:p-12">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
//           {/* Left Side: Contact Information & Form */}
//           <div className="col-span-1 lg:col-span-5 flex flex-col justify-between">
//             <div>
//               <h2 className="text-3xl font-extrabold text-[#212261] tracking-tight mb-2 border-l-4 border-[#0da89e] pl-3 uppercase">
//                 Contact Us
//               </h2>
//               <p className="text-sm text-gray-500 mb-8">Get in touch with our team for questions or inquiries.</p>

//               {/* Info Rows */}
//               <div className="space-y-6 text-sm text-gray-700">
//                 <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
//                   <span className="text-lg mt-0.5">📍</span>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-0.5">Address</h4>
//                     <p className="leading-relaxed">
//                       Vardaan Electronics Industries Pvt. Ltd.<br />
//                       A-184, Sector 63, Noida,<br />
//                       Uttar Pradesh, 201301, India
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#212261]">
//                   <span className="text-lg">📞</span>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-0.5">Phone</h4>
//                     <a href="tel:+919971598932" className="hover:underline hover:text-[#0da89e] transition-colors">
//                       +91-9971598932
//                     </a>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
//                   <span className="text-lg">📧</span>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-0.5">Email</h4>
//                     <a href="mailto:info@vardaanindustries.in" className="hover:underline hover:text-[#0da89e] transition-colors">
//                       info@vardaanindustries.in
//                     </a>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#212261]">
//                   <span className="text-lg">🌐</span>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-0.5">Website</h4>
//                     <a href="https://www.vardaanindustries.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-[#0da89e] transition-colors">
//                       www.vardaanindustries.com
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Quick Contact Form */}
//             <form onSubmit={handleSubmit} className="mt-10 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-inner">
//               <h3 className="text-base font-bold text-[#212261] mb-4">Send a Quick Message</h3>
//               <div className="space-y-3">
//                 <input
//                   type="text"
//                   placeholder="Your Full Name"
//                   value={formState.name}
//                   onChange={(e) => setFormState({ ...formState, name: e.target.value })}
//                   required
//                   className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//                 />
//                 <input
//                   type="email"
//                   placeholder="Your Email Address"
//                   value={formState.email}
//                   onChange={(e) => setFormState({ ...formState, email: e.target.value })}
//                   required
//                   className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//                 />
//                 <textarea
//                   placeholder="Your Message"
//                   rows={3}
//                   value={formState.message}
//                   onChange={(e) => setFormState({ ...formState, message: e.target.value })}
//                   required
//                   className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black resize-none"
//                 />
//                 <button
//                   type="submit"
//                   disabled={submitted}
//                   className="w-full py-2 bg-[#212261] hover:bg-[#0da89e] text-white text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer disabled:bg-gray-400"
//                 >
//                   {submitted ? "✓ Sent Successfully" : "Send Inquiry"}
//                 </button>
//               </div>
//             </form>
//           </div>

//           {/* Right Side: Map */}
//           <div className="col-span-1 lg:col-span-7 flex flex-col">
//             <div className="w-full h-full min-h-[300px] sm:min-h-[450px] lg:min-h-0 rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex">
//               <iframe
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2829901667606!2d77.37559407550037!3d28.621279475670864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef40a16efab9%3A0x8ff606bb0545b36f!2sVardaan%20Electronics%20Industries%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1752839118506!5m2!1sen!2sin"
//                 width="100%"
//                 height="100%"
//                 style={{ border: 0 }}
//                 allowFullScreen={true}
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 className="w-full h-full min-h-[300px] sm:min-h-[450px]"
//               />
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }


// "use client";

// import React, { useState } from "react";

// // ✅ Paste your Google Apps Script Web App URL here
// const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxE3MjGW5MKlvD5YicgSaXv_SGofS59tKNromUmUxd3x4BbPVxcBLAdvFCqKVTVP0Cn/exec";

// export default function ContactUsPage() {
//   const [formState, setFormState] = useState({
//     name: "", email: "", phone: "", message: "",
//   });
//   const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setStatus("loading");

//     try {
//       await fetch(GOOGLE_SCRIPT_URL, {
//         method: "POST",
//         mode: "no-cors", // Required for Apps Script
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formState),
//       });

//       // no-cors means we can't read the response, so assume success
//       setStatus("success");
//       setTimeout(() => {
//         setStatus("idle");
//         setFormState({ name: "", email: "", phone: "", message: "" });
//       }, 3000);
//     } catch (err) {
//       setStatus("error");
//       setTimeout(() => setStatus("idle"), 3000);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
//       <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl p-6 sm:p-10 md:p-12">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
//           {/* Left Side */}
//           <div className="col-span-1 lg:col-span-5 flex flex-col justify-between">
//             <div>
//               <h2 className="text-3xl font-extrabold text-[#212261] tracking-tight mb-2 border-l-4 border-[#0da89e] pl-3 uppercase">
//                 Contact Us
//               </h2>
//               <p className="text-sm text-gray-500 mb-8">Get in touch with our team for questions or inquiries.</p>

//               <div className="space-y-6 text-sm text-gray-700">
//                 <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
//                   <span className="text-lg mt-0.5">📍</span>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-0.5">Address</h4>
//                     <p className="leading-relaxed">
//                       Vardaan Electronics Industries Pvt. Ltd.<br />
//                       A-184, Sector 63, Noida,<br />
//                       Uttar Pradesh, 201301, India
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#212261]">
//                   <span className="text-lg">📞</span>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-0.5">Phone</h4>
//                     <a href="tel:+919971598932" className="hover:underline hover:text-[#0da89e] transition-colors">+91-9971598932</a>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
//                   <span className="text-lg">📧</span>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-0.5">Email</h4>
//                     <a href="mailto:info@vardaanindustries.in" className="hover:underline hover:text-[#0da89e] transition-colors">info@vardaanindustries.in</a>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#212261]">
//                   <span className="text-lg">🌐</span>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-0.5">Website</h4>
//                     <a href="https://www.vardaanindustries.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-[#0da89e] transition-colors">www.vardaanindustries.com</a>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Quick Contact Form */}
//             <form onSubmit={handleSubmit} className="mt-10 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-inner">
//               <h3 className="text-base font-bold text-[#212261] mb-4">Send a Quick Message</h3>
//               <div className="space-y-3">
//                 <input
//                   type="text"
//                   placeholder="Your Full Name"
//                   value={formState.name}
//                   onChange={(e) => setFormState({ ...formState, name: e.target.value })}
//                   required
//                   className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//                 />
//                 <input
//                   type="email"
//                   placeholder="Your Email Address"
//                   value={formState.email}
//                   onChange={(e) => setFormState({ ...formState, email: e.target.value })}
//                   required
//                   className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//                 />
//                 <input
//                   type="tel"
//                   placeholder="Your Phone Number (optional)"
//                   value={formState.phone}
//                   onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
//                   className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//                 />
//                 <textarea
//                   placeholder="Your Message"
//                   rows={3}
//                   value={formState.message}
//                   onChange={(e) => setFormState({ ...formState, message: e.target.value })}
//                   required
//                   className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black resize-none"
//                 />
//                 <button
//                   type="submit"
//                   disabled={status === "loading" || status === "success"}
//                   className="w-full py-2 bg-[#212261] hover:bg-[#0da89e] text-white text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer disabled:bg-gray-400"
//                 >
//                   {status === "loading" && "⏳ Sending..."}
//                   {status === "success" && "✓ Sent Successfully!"}
//                   {status === "error" && "❌ Failed — Try Again"}
//                   {status === "idle" && "Send Inquiry"}
//                 </button>
//               </div>
//             </form>
//           </div>

//           {/* Right Side: Map */}
//           <div className="col-span-1 lg:col-span-7 flex flex-col">
//             <div className="w-full h-full min-h-[300px] sm:min-h-[450px] lg:min-h-0 rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex">
//               <iframe
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2829901667606!2d77.37559407550037!3d28.621279475670864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef40a16efab9%3A0x8ff606bb0545b36f!2sVardaan%20Electronics%20Industries%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1752839118506!5m2!1sen!2sin"
//                 width="100%"
//                 height="100%"
//                 style={{ border: 0 }}
//                 allowFullScreen={true}
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 className="w-full h-full min-h-[300px] sm:min-h-[450px]"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// If using shadcn/ui
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters").max(50),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits").max(15),
  subject: z.string().min(3, "Subject is required").max(80),
  message: z.string().min(10, "Message must be at least 10 characters").max(500),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactUsPage() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
  });

  const messageValue = watch("message") || "";

  const onSubmit = async (data: FormData) => {
    console.log("Submitted:", data);

    // simulate API
    await new Promise((res) => setTimeout(res, 1000));

    reset();
    alert("Message sent successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 flex items-center justify-center">
      <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">

        {/* LEFT INFO */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-3xl font-bold text-[#212261] border-l-4 border-[#0da89e] pl-3">
            Contact Us
          </h2>

          <p className="text-sm text-gray-500">
            Get in touch with our team for questions or inquiries.
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-gray-50 p-5 rounded-xl">

            {/* Full Name */}
            <div>
              <label className="text-sm font-semibold">Full Name</label>
              <Input {...register("fullName")} placeholder="John Doe" />
              {errors.fullName && (
                <p className="text-red-500 text-xs">{errors.fullName.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-semibold">Email</label>
              <Input type="email" {...register("email")} placeholder="john@email.com" />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email.message}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-semibold">Phone Number</label>
              <Input {...register("phone")} placeholder="+91XXXXXXXXXX" />
              {errors.phone && (
                <p className="text-red-500 text-xs">{errors.phone.message}</p>
              )}
            </div>

            {/* Subject */}
            <div>
              <label className="text-sm font-semibold">Subject</label>
              <Input {...register("subject")} placeholder="Inquiry about product" />
              {errors.subject && (
                <p className="text-red-500 text-xs">{errors.subject.message}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="text-sm font-semibold flex justify-between">
                Message
                <span className="text-xs text-gray-500">
                  {messageValue.length}/500
                </span>
              </label>

              <Textarea
                {...register("message")}
                maxLength={500}
                placeholder="Write your message..."
                className="min-h-[120px]"
              />

              {errors.message && (
                <p className="text-red-500 text-xs">{errors.message.message}</p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#212261] hover:bg-[#0da89e]"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>

        {/* RIGHT MAP */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl overflow-hidden shadow-lg border h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2829901667606!2d77.37559407550037!3d28.621279475670864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef40a16efab9%3A0x8ff606bb0545b36f!2sVardaan%20Electronics%20Industries%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1752839118506!5m2!1sen!2sin"
              width="100%"
              height="100%"
              className="w-full h-full min-h-[400px]"
              loading="lazy"
            />
          </div>
        </div>

      </div>
    </div>
  );
}