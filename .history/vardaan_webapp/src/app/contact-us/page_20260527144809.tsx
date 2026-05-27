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


// "use client";

// import React, { useState } from "react";
// import { useForm } from "react-hook-form";

// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Button } from "@/components/ui/button";

// type FormData = {
//   fullName: string;
//   email: string;
//   phone: string;
//   subject: string;
//   message: string;
// };

// export default function ContactUsPage() {
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     watch,
//     reset,
//     formState: { errors },
//   } = useForm<FormData>({
//     mode: "onChange",
//   });

//   const message = watch("message") || "";

//   const onSubmit = async (data: FormData) => {
//   try {
//     setLoading(true);

//     const res = await fetch(process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL as string, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(data),
//     });

//     if (!res.ok) throw new Error("Failed to submit");

//     setSuccess(true);
//     reset();

//     setTimeout(() => setSuccess(false), 3000);
//   } catch (err) {
//     alert("Something went wrong. Try again.");
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] flex items-center justify-center p-4">
//   <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl p-6 md:p-10">

//     <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

//       {/* LEFT FORM */}
//       <div className="lg:col-span-5 flex flex-col">
//         <h2 className="text-3xl font-bold text-[#212261] border-l-4 border-[#0da89e] pl-3">
//           Contact Us
//         </h2>

//         <p className="text-sm text-gray-500 mt-2">
//           Fill the form and we’ll get back to you.
//         </p>

//         <form className="mt-2 space-y-4  p-3 rounded-xl flex-1 overflow-auto">

//           {/* FULL NAME */}
//           <div>
//             <label className="text-sm text-gray-600 font-semibold">Full Name</label>
//             <Input
//               maxLength={50}
//               className="border border-gray-500  placeholder:text-gray-400 focus:ring-2 focus:ring-[#0da89e] focus:border-transparent"
//               placeholder="John Doe"
//               {...register("fullName", {
//                 required: "Full name is required",
//                 minLength: { value: 3, message: "Minimum 3 characters" },
//               })}
//             />
//             {errors.fullName && (
//               <p className="text-red-500 text-xs">{errors.fullName.message}</p>
//             )}
//           </div>

//           {/* EMAIL */}
//           <div>
//             <label className="text-sm text-gray-600 font-semibold">Email</label>
//             <Input
//               type="email"
//               placeholder="john@email.com"
//               className="border border-gray-500 focus:ring-2 placeholder:text-gray-400 focus:ring-[#0da89e] focus:border-transparent"
//               {...register("email", {
//                 required: "Email is required",
//                 pattern: {
//                   value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                   message: "Invalid email format",
//                 },
//               })}
//             />
//             {errors.email && (
//               <p className="text-red-500 text-xs">{errors.email.message}</p>
//             )}
//           </div>

//           {/* PHONE */}
//           <div>
//             <label className="text-sm text-gray-600 font-semibold">Phone Number</label>
//             <Input
//               maxLength={15}
//               placeholder="+91XXXXXXXXXX"
//               className="border border-gray-500 focus:ring-2 placeholder:text-gray-400 focus:ring-[#0da89e] focus:border-transparent"
//               {...register("phone", {
//                 required: "Phone is required",
//                 minLength: { value: 10, message: "Minimum 10 digits" },
//               })}
//             />
//             {errors.phone && (
//               <p className="text-red-500 text-xs">{errors.phone.message}</p>
//             )}
//           </div>

//           {/* SUBJECT */}
//           <div>
//             <label className="text-sm text-gray-600 font-semibold">Subject</label>
//             <Input
//               maxLength={80}
//               placeholder="Inquiry about product"
//               className="border border-gray-500  placeholder:text-gray-400 focus:ring-2 focus:ring-[#0da89e] focus:border-transparent"
//               {...register("subject", {
//                 required: "Subject is required",
//                 minLength: { value: 3, message: "Too short subject" },
//               })}
//             />
//             {errors.subject && (
//               <p className="text-red-500 text-xs">{errors.subject.message}</p>
//             )}
//           </div>

//           {/* MESSAGE */}
//           <div>
//             <label className="text-sm text-gray-600 font-semibold flex justify-between">
//               Message
//               <span className="text-xs text-gray-500">
//                 {message.length}/500
//               </span>
//             </label>

//             <Textarea
//               maxLength={500}
//               placeholder="Write your message..."
//               className="border border-gray-500  placeholder:text-gray-400 focus:ring-2 focus:ring-[#0da89e] focus:border-transparent"
//               {...register("message", {
//                 required: "Message is required",
//                 minLength: { value: 10, message: "Minimum 10 characters" },
//               })}
//               {...register("message", {
//                 required: "Message is required",
//                 minLength: { value: 10, message: "Minimum 10 characters" },
//               })}
//             />

//             {errors.message && (
//               <p className="text-red-500 text-xs">{errors.message.message}</p>
//             )}
//           </div>

//           <Button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-[#212261] hover:bg-[#0da89e]"
//           >
//             {loading ? "Sending..." : success ? "Sent ✔" : "Send Message"}
//           </Button>
//         </form>
//       </div>

//       {/* RIGHT MAP */}
//       <div className="lg:col-span-7 h-full">
//         <div className="w-full h-full min-h-[600px] rounded-2xl overflow-hidden border shadow-lg">
//           <iframe
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2829901667606!2d77.37559407550037!3d28.621279475670864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef40a16efab9%3A0x8ff606bb0545b36f!2sVardaan%20Electronics%20Industries%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1752839118506!5m2!1sen!2sin"
//             className="w-full h-full"
//             loading="lazy"
//           />
//         </div>
//       </div>

//     </div>
//   </div>
// </div>
//   );
// }