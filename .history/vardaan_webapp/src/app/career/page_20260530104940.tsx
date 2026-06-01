
// // "use client";

// // import React, { useState } from "react";
// // import { useForm } from "react-hook-form";
// // const JOBS = [
// //   {
// //     title: "Embedded Systems Engineer",
// //     dept: "R&D / Engineering",
// //     loc: "Noida, UP",
// //     type: "Full-time",
// //     applyUrl:
// //       "https://docs.google.com/forms/d/e/1FAIpQLScGSzJOtyRl1tAv7oBQzhf1aBiD0M0EdqLH2c3wD2vkb83TBQ/viewform",
// //   },
// //   {
// //     title: "Frontend Web Developer",
// //     dept: "IT / Product Development",
// //     loc: "Noida, UP",
// //     type: "Full-time",
// //     applyUrl:
// //       "https://docs.google.com/forms/d/e/1FAIpQLScGSzJOtyRl1tAv7oBQzhf1aBiD0M0EdqLH2c3wD2vkb83TBQ/viewform",
// //   },
// // ];

// // type FormData = {
// //   fullname: string;
// //   email: string;
// //   phone: string;
// //   subject: string;
// //   message?: string;
// //   resume: FileList;
// //   formType: string;
// // };

// // const POSITIONS = [
// //   "Embedded Systems Engineer",
// //   "Frontend Web Developer",
// //   "Other / General Application",
// // ];

// // export default function CareerPage() {
// //   const [submitting, setSubmitting] = useState(false);
// //   const [done, setDone] = useState(false);
// //   const [submitError, setSubmitError] = useState(false);

// //   const {
// //     register,
// //     handleSubmit,
// //     reset,
// //     watch,
// //     formState: { errors, touchedFields },
// //   } = useForm<FormData>({ mode: "onTouched" });

// //   const messageValue = watch("message", "");

// //   const onSubmit = async (data: FormData) => {
// //     setSubmitting(true);
// //     setSubmitError(false);

// //     try {
// //       const formData = new FormData();
      
// //       formData.append("fullname", data.fullname);
// //       formData.append("email", data.email);
// //       formData.append("phone", data.phone);
// //       formData.append("subject", data.subject);
// //       formData.append("formType", "career");           // ← Important for script
// //       if (data.message) formData.append("message", data.message);
// //       formData.append("resume", data.resume[0]);
     

// //       await fetch(
// //         // process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL as string,
// //         "https://script.google.com/macros/s/AKfycbxE3MjGW5MKlvD5YicgSaXv_SGofS59tKNromUmUxd3x4BbPVxcBLAdvFCqKVTVP0Cn/exec",
// //         {
// //           method: "POST",
// //           mode: "no-cors",
// //           headers: {
// //             "Content-Type": "application/json",
// //           },
// //           body: formData,
// //         }
// //       );

// //       // Optional: You can check response if needed
// //       // const result = await response.text();

// //       reset();
// //       setDone(true);
// //       setTimeout(() => setDone(false), 4000);
// //     } catch (err) {
// //       console.error(err);
// //       setSubmitError(true);
// //       setTimeout(() => setSubmitError(false), 4000);
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   const fieldClass = (hasError: boolean, isTouched: boolean) =>
// //     `w-full px-4 py-3 text-sm text-gray-800 rounded-lg border-2 bg-white outline-none transition-all duration-200 placeholder:text-gray-400
// //     ${hasError
// //       ? "border-red-400 focus:border-red-500 bg-red-50"
// //       : isTouched && !hasError
// //       ? "border-[#0da89e] focus:border-[#0da89e]"
// //       : "border-gray-200 focus:border-[#212261]"
// //     }`;

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
// //       {/* Decorative blobs */}
// //       <div className="absolute inset-0 overflow-hidden pointer-events-none">
// //         <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white opacity-5" />
// //         <div className="absolute -bottom-32 -right-32 w-[32rem] h-[32rem] rounded-full bg-white opacity-5" />
// //       </div>

// //       <div className="relative max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
// //         <div className="h-1.5 w-full bg-gradient-to-r from-[#0da89e] via-[#212261] to-[#0da89e]" />

// //         <div className="p-8 sm:p-12">
// //           {/* PAGE HEADER */}
// //           <div className="mb-10">
// //             <div className="inline-flex items-center gap-2 bg-[#0da89e]/10 px-4 py-1.5 rounded-full mb-4">
// //               <span className="w-2 h-2 rounded-full bg-[#0da89e] animate-pulse" />
// //               <span className="text-xs font-bold uppercase tracking-widest text-[#0da89e]">
// //                 We're Hiring
// //               </span>
// //             </div>
// //             <h1 className="text-3xl sm:text-4xl font-extrabold text-[#212261] tracking-tight border-l-4 border-[#0da89e] pl-4">
// //               Career Opportunities
// //             </h1>
// //             <p className="text-gray-500 text-sm mt-2 pl-4">
// //               Join our team of technology innovators at Vardaan Electronics Industries
// //             </p>
// //           </div>

// //           {/* ABOUT SECTION */}
// //           <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-10 max-w-3xl">
// //             Vardaan Electronics Industries Pvt. Ltd. is continually looking for
// //             creative, energetic, and highly analytical minds to join our R&D and
// //             production units in Noida. We offer a dynamic work environment where
// //             innovation and excellence are always encouraged.
// //           </p>

// //           {/* JOB OPENINGS */}
// //           <div className="mb-12">
// //             <h2 className="text-xl font-extrabold text-[#212261] mb-5 border-l-4 border-[#0da89e] pl-3">
// //               Current Openings
// //             </h2>
// //             {/* Your existing job table/cards go here */}
// //           </div>

// //           {/* RESUME FORM */}
// //           <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
// //             <div className="bg-[#212261] px-8 py-6">
// //               <h2 className="text-xl font-extrabold text-white tracking-tight">
// //                 Submit Your Resume
// //               </h2>
// //               <p className="text-white/60 text-sm mt-1">
// //                 Can't find the right role? Drop us your details and we'll reach out when something fits.
// //               </p>
// //             </div>

// //             <div className="bg-gray-50 p-8">
// //               {done && (
// //                 <div className="mb-6 flex items-start gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 px-5 py-4 rounded-xl text-sm">
// //                   <span className="text-xl">✅</span>
// //                   <div>
// //                     <p className="font-bold text-base">Application submitted successfully!</p>
// //                     <p className="text-emerald-600 text-xs mt-0.5">
// //                       Thank you! Our HR team will review your application soon.
// //                     </p>
// //                   </div>
// //                 </div>
// //               )}

// //               {submitError && (
// //                 <div className="mb-6 flex items-start gap-3 bg-red-50 border border-red-200 text-red-600 px-5 py-4 rounded-xl text-sm">
// //                   <span className="text-xl">❌</span>
// //                   <div>
// //                     <p className="font-bold">Submission failed</p>
// //                     <p className="text-xs mt-0.5">Please try again or email us at info@vardaanindustries.in</p>
// //                   </div>
// //                 </div>
// //               )}

// //               <form onSubmit={handleSubmit(onSubmit)} noValidate>
// //                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
// //                   {/* Full Name */}
// //                   <div className="flex flex-col gap-1">
// //                     <label htmlFor="fullname" className="text-xs font-bold uppercase tracking-widest text-[#212261]">
// //                       Full Name <span className="text-red-500">*</span>
// //                     </label>
// //                     <input
// //                       id="fullname"
// //                       type="text"
// //                       placeholder="e.g. Rajesh Kumar"
// //                       {...register("fullname", {
// //                         required: "Full name is required",
// //                         minLength: { value: 3, message: "Name must be at least 3 characters" },
// //                         pattern: { value: /^[a-zA-Z\s'.]+$/, message: "Only letters and spaces allowed" },
// //                       })}
// //                       className={fieldClass(!!errors.fullname, !!touchedFields.fullname)}
// //                     />
// //                     {errors.fullname && <p className="text-xs text-red-500">⚠ {errors.fullname.message}</p>}
// //                   </div>

// //                   {/* Email */}
// //                   <div className="flex flex-col gap-1">
// //                     <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-[#212261]">
// //                       Email Address <span className="text-red-500">*</span>
// //                     </label>
// //                     <input
// //                       id="email"
// //                       type="email"
// //                       placeholder="e.g. rajesh@company.com"
// //                       {...register("email", {
// //                         required: "Email address is required",
// //                         pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
// //                       })}
// //                       className={fieldClass(!!errors.email, !!touchedFields.email)}
// //                     />
// //                     {errors.email && <p className="text-xs text-red-500">⚠ {errors.email.message}</p>}
// //                   </div>

// //                   {/* Phone */}
// //                   <div className="flex flex-col gap-1">
// //                     <label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-[#212261]">
// //                       Phone Number <span className="text-red-500">*</span>
// //                     </label>
// //                     <div className="relative">
// //                       <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-semibold">+91</span>
// //                       <input
// //                         id="phone"
// //                         type="tel"
// //                         placeholder="9876543210"
// //                         maxLength={10}
// //                         {...register("phone", {
// //                           required: "Phone number is required",
// //                           pattern: { value: /^[6-9]\d{9}$/, message: "Enter a valid 10-digit Indian mobile number" },
// //                         })}
// //                         className={`${fieldClass(!!errors.phone, !!touchedFields.phone)} pl-12`}
// //                       />
// //                     </div>
// //                     {errors.phone && <p className="text-xs text-red-500">⚠ {errors.phone.message}</p>}
// //                   </div>

// //                   {/* Position */}
// //                   <div className="flex flex-col gap-1">
// //                     <label htmlFor="subject" className="text-xs font-bold uppercase tracking-widest text-[#212261]">
// //                       Position Applying For <span className="text-red-500">*</span>
// //                     </label>
// //                     <select
// //                       id="subject"
// //                       {...register("subject", { required: "Please select a position" })}
// //                       className={`${fieldClass(!!errors.subject, !!touchedFields.subject)} appearance-none cursor-pointer`}
// //                     >
// //                       <option value="">Select a position…</option>
// //                       {POSITIONS.map((p) => (
// //                         <option key={p} value={p}>{p}</option>
// //                       ))}
// //                     </select>
// //                     {errors.subject && <p className="text-xs text-red-500">⚠ {errors.subject.message}</p>}
// //                   </div>

// //                   {/* Resume */}
// //                   <div className="sm:col-span-2 flex flex-col gap-1">
// //                     <label htmlFor="resume" className="text-xs font-bold uppercase tracking-widest text-[#212261]">
// //                       Upload Resume <span className="text-red-500">*</span>
// //                     </label>
// //                     <input
// //                       id="resume"
// //                       type="file"
// //                       accept=".pdf,.doc,.docx"
// //                       {...register("resume", {
// //                         required: "Please upload your resume",
// //                         validate: (files) => {
// //                           const file = files?.[0];
// //                           if (file?.size > 5 * 1024 * 1024) return "File size must be less than 5MB";
// //                           return true;
// //                         },
// //                       })}
// //                       className="w-full px-4 py-3 text-sm text-gray-800 rounded-lg border-2 border-gray-200 bg-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#0da89e] file:text-white hover:file:bg-[#0b8a7f]"
// //                     />
// //                     {errors.resume && <p className="text-xs text-red-500">⚠ {errors.resume.message}</p>}
// //                     <p className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX (Max 5MB)</p>
// //                   </div>

// //                   {/* Message (Optional) */}
// //                   <div className="sm:col-span-2 flex flex-col gap-1">
// //                     <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-[#212261]">
// //                       Cover Message <span className="text-gray-400">(Optional)</span>
// //                     </label>
// //                     <textarea
// //                       id="message"
// //                       rows={5}
// //                       placeholder="Briefly describe your experience, skills..."
// //                       maxLength={1000}
// //                       {...register("message", {
// //                         minLength: { value: 10, message: "Message must be at least 10 characters" },
// //                         maxLength: { value: 1000, message: "Message cannot exceed 1000 characters" },
// //                       })}
// //                       className={`${fieldClass(!!errors.message, !!touchedFields.message)} resize-none`}
// //                     />
// //                     <span className="text-xs text-right text-gray-400">
// //                       {messageValue?.length ?? 0}/1000
// //                     </span>
// //                     {errors.message && <p className="text-xs text-red-500">⚠ {errors.message.message}</p>}
// //                   </div>
// //                 </div>

// //                 <button
// //                   type="submit"
// //                   disabled={submitting || done}
// //                   className={`mt-8 w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-300
// //                     ${submitting || done
// //                       ? "bg-gray-300 text-gray-500 cursor-not-allowed"
// //                       : "bg-[#212261] hover:bg-[#0da89e] text-white cursor-pointer shadow-lg hover:shadow-xl active:scale-[0.98]"
// //                     }`}
// //                 >
// //                   {submitting ? "Submitting Application..." : done ? "✓ Application Submitted!" : "Submit Application →"}
// //                 </button>
// //               </form>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// "use client";

// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";

// const JOBS = [
//   {
//     title: "Embedded Systems Engineer",
//     dept: "R&D / Engineering",
//     loc: "Noida, UP",
//     type: "Full-time",
//     icon: "🔌",
//     description: "Design and develop embedded systems for railway electronics, working with microcontrollers, RTOS, and communication protocols.",
//     applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLScGSzJOtyRl1tAv7oBQzhf1aBiD0M0EdqLH2c3wD2vkb83TBQ/viewform",
//   },
//   {
//     title: "Frontend Web Developer",
//     dept: "IT / Product Development",
//     loc: "Noida, UP",
//     type: "Full-time",
//     icon: "💻",
//     description: "Build responsive web applications for railway management systems using React, Next.js, and modern UI frameworks.",
//     applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLScGSzJOtyRl1tAv7oBQzhf1aBiD0M0EdqLH2c3wD2vkb83TBQ/viewform",
//   },
// ];

// type FormData = {
//   fullname: string;
//   email: string;
//   phone: string;
//   subject: string;
//   message?: string;
//   resume: FileList;
//   formType: string;
// };

// const POSITIONS = [
//   "Embedded Systems Engineer",
//   "Frontend Web Developer",
//   "Other / General Application",
// ];

// export default function CareerPage() {
//   const [submitting, setSubmitting] = useState(false);
//   const [done, setDone] = useState(false);
//   const [submitError, setSubmitError] = useState(false);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     setVisible(true);
//   }, []);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     watch,
//     formState: { errors, touchedFields },
//   } = useForm<FormData>({ mode: "onTouched" });

//   const messageValue = watch("message", "");

//   const onSubmit = async (data: FormData) => {
//     setSubmitting(true);
//     setSubmitError(false);

//     try {
//       const formData = new FormData();
      
//       formData.append("fullname", data.fullname);
//       formData.append("email", data.email);
//       formData.append("phone", data.phone);
//       formData.append("subject", data.subject);
//       formData.append("formType", "career");
//       if (data.message) formData.append("message", data.message);
//       formData.append("resume", data.resume[0]);

//       await fetch(
//         "https://script.google.com/macros/s/AKfycbxE3MjGW5MKlvD5YicgSaXv_SGofS59tKNromUmUxd3x4BbPVxcBLAdvFCqKVTVP0Cn/exec",
//         {
//           method: "POST",
//           mode: "no-cors",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: formData,
//         }
//       );

//       reset();
//       setDone(true);
//       setTimeout(() => setDone(false), 4000);
//     } catch (err) {
//       console.error(err);
//       setSubmitError(true);
//       setTimeout(() => setSubmitError(false), 4000);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const fieldClass = (hasError: boolean, isTouched: boolean) =>
//     `w-full px-4 py-3 text-sm text-gray-800 rounded-xl border-2 bg-white outline-none transition-all duration-200 placeholder:text-gray-400
//     ${hasError
//       ? "border-red-400 focus:border-red-500 bg-red-50"
//       : isTouched && !hasError
//       ? "border-[#0da89e] focus:border-[#0da89e]"
//       : "border-gray-200 focus:border-[#212261]"
//     }`;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 font-sans overflow-x-hidden">
      
//       {/* Hero Section */}
//       <section className="relative max-w-7xl mx-auto mb-12">
//         <div className={`text-center transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//           <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-2.5 rounded-full mb-6">
//             <span className="w-2 h-2 rounded-full bg-[#0da89e] animate-pulse" />
//             <span className="text-xs font-bold uppercase tracking-widest text-white">
//               We're Hiring
//             </span>
//           </div>
//           <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight mb-4">
//             Join Our Team
//           </h1>
//           <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
//             Build the future of railway technology with Vardaan Electronics
//           </p>
//         </div>
//       </section>

//       <div className="relative max-w-7xl mx-auto">
//         {/* Main Content Card */}
//         <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
//           <div className="h-1.5 w-full bg-gradient-to-r from-[#0da89e] via-[#212261] to-[#0da89e]" />

//           <div className="p-6 sm:p-8 md:p-12">
            
//             {/* About Section */}
//             <div className="mb-12">
//               <h2 className="text-2xl md:text-3xl font-bold text-[#212261] mb-4 flex items-center gap-2">
//                 <span className="w-1 h-8 bg-[#0da89e] rounded-full"></span>
//                 Why Join Vardaan?
//               </h2>
//               <p className="text-gray-600 text-base md:text-lg leading-relaxed">
//                 Vardaan Electronics Industries Pvt. Ltd. is continually looking for
//                 creative, energetic, and highly analytical minds to join our R&D and
//                 production units in Noida. We offer a dynamic work environment where
//                 innovation and excellence are always encouraged, with opportunities to
//                 work on cutting-edge railway technology that impacts millions of passengers daily.
//               </p>
//             </div>

//             {/* Job Openings Section */}
//             <div className="mb-12">
//               <h2 className="text-2xl md:text-3xl font-bold text-[#212261] mb-6 flex items-center gap-2">
//                 <span className="w-1 h-8 bg-[#0da89e] rounded-full"></span>
//                 Current Openings
//               </h2>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {JOBS.map((job, index) => (
//                   <div
//                     key={index}
//                     className="group bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-[#0da89e] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
//                   >
//                     <div className="flex items-start justify-between mb-4">
//                       <div className="text-3xl">{job.icon}</div>
//                       <span className="px-3 py-1 bg-[#0da89e]/10 text-[#0da89e] text-xs font-semibold rounded-full">
//                         {job.type}
//                       </span>
//                     </div>
//                     <h3 className="text-xl font-bold text-[#212261] mb-2 group-hover:text-[#0da89e] transition-colors">
//                       {job.title}
//                     </h3>
//                     <div className="flex items-center gap-4 mb-3 text-sm text-gray-500">
//                       <span className="flex items-center gap-1">
//                         <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
//                         </svg>
//                         {job.dept}
//                       </span>
//                       <span className="flex items-center gap-1">
//                         <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                           <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//                         </svg>
//                         {job.loc}
//                       </span>
//                     </div>
//                     <p className="text-gray-600 text-sm leading-relaxed mb-4">
//                       {job.description}
//                     </p>
//                     <a
//                       href={job.applyUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="inline-flex items-center gap-2 text-[#0da89e] font-semibold text-sm hover:gap-3 transition-all"
//                     >
//                       Apply Now
//                       <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                       </svg>
//                     </a>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Resume Form Section */}
//             <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
//               <div className="bg-gradient-to-r from-[#212261] to-[#0da89e] px-6 sm:px-8 py-6">
//                 <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
//                   Submit Your Resume
//                 </h2>
//                 <p className="text-white/70 text-sm mt-1">
//                   Can't find the right role? Drop us your details and we'll reach out when something fits.
//                 </p>
//               </div>

//               <div className="bg-gray-50 p-6 sm:p-8">
//                 {/* Success Message */}
//                 {done && (
//                   <div className="mb-6 flex items-start gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 px-5 py-4 rounded-xl text-sm animate-in slide-in-from-top-2">
//                     <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                     </svg>
//                     <div>
//                       <p className="font-bold text-base">Application submitted successfully!</p>
//                       <p className="text-emerald-600 text-xs mt-0.5">
//                         Thank you! Our HR team will review your application soon.
//                       </p>
//                     </div>
//                   </div>
//                 )}

//                 {/* Error Message */}
//                 {submitError && (
//                   <div className="mb-6 flex items-start gap-3 bg-red-50 border border-red-200 text-red-600 px-5 py-4 rounded-xl text-sm">
//                     <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                     </svg>
//                     <div>
//                       <p className="font-bold">Submission failed</p>
//                       <p className="text-xs mt-0.5">Please try again or email us at info@vardaanindustries.in</p>
//                     </div>
//                   </div>
//                 )}

//                 <form onSubmit={handleSubmit(onSubmit)} noValidate>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    
//                     {/* Full Name */}
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
//                         Full Name <span className="text-red-500">*</span>
//                       </label>
//                       <input
//                         type="text"
//                         placeholder="e.g. Rajesh Kumar"
//                         {...register("fullname", {
//                           required: "Full name is required",
//                           minLength: { value: 3, message: "Name must be at least 3 characters" },
//                           pattern: { value: /^[a-zA-Z\s'.]+$/, message: "Only letters and spaces allowed" },
//                         })}
//                         className={fieldClass(!!errors.fullname, !!touchedFields.fullname)}
//                       />
//                       {errors.fullname && (
//                         <p className="text-xs text-red-500 flex items-center gap-1">
//                           <span>⚠</span> {errors.fullname.message}
//                         </p>
//                       )}
//                     </div>

//                     {/* Email */}
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
//                         Email Address <span className="text-red-500">*</span>
//                       </label>
//                       <input
//                         type="email"
//                         placeholder="e.g. rajesh@company.com"
//                         {...register("email", {
//                           required: "Email address is required",
//                           pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
//                         })}
//                         className={fieldClass(!!errors.email, !!touchedFields.email)}
//                       />
//                       {errors.email && (
//                         <p className="text-xs text-red-500 flex items-center gap-1">
//                           <span>⚠</span> {errors.email.message}
//                         </p>
//                       )}
//                     </div>

//                     {/* Phone */}
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
//                         Phone Number <span className="text-red-500">*</span>
//                       </label>
//                       <div className="relative">
//                         <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-semibold">+91</span>
//                         <input
//                           type="tel"
//                           placeholder="9876543210"
//                           maxLength={10}
//                           {...register("phone", {
//                             required: "Phone number is required",
//                             pattern: { value: /^[6-9]\d{9}$/, message: "Enter a valid 10-digit Indian mobile number" },
//                           })}
//                           className={`${fieldClass(!!errors.phone, !!touchedFields.phone)} pl-12`}
//                         />
//                       </div>
//                       {errors.phone && (
//                         <p className="text-xs text-red-500 flex items-center gap-1">
//                           <span>⚠</span> {errors.phone.message}
//                         </p>
//                       )}
//                     </div>

//                     {/* Position */}
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
//                         Position Applying For <span className="text-red-500">*</span>
//                       </label>
//                       <select
//                         {...register("subject", { required: "Please select a position" })}
//                         className={`${fieldClass(!!errors.subject, !!touchedFields.subject)} appearance-none cursor-pointer bg-white`}
//                       >
//                         <option value="">Select a position…</option>
//                         {POSITIONS.map((p) => (
//                           <option key={p} value={p}>{p}</option>
//                         ))}
//                       </select>
//                       {errors.subject && (
//                         <p className="text-xs text-red-500 flex items-center gap-1">
//                           <span>⚠</span> {errors.subject.message}
//                         </p>
//                       )}
//                     </div>

//                     {/* Resume Upload */}
//                     <div className="md:col-span-2 flex flex-col gap-1.5">
//                       <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
//                         Upload Resume <span className="text-red-500">*</span>
//                       </label>
//                       <div className="relative">
//                         <input
//                           type="file"
//                           accept=".pdf,.doc,.docx"
//                           {...register("resume", {
//                             required: "Please upload your resume",
//                             validate: (files) => {
//                               const file = files?.[0];
//                               if (file?.size > 5 * 1024 * 1024) return "File size must be less than 5MB";
//                               return true;
//                             },
//                           })}
//                           className="w-full px-4 py-2.5 text-sm text-gray-600 rounded-xl border-2 border-gray-200 bg-white file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#0da89e] file:text-white hover:file:bg-[#0b8a7f] file:cursor-pointer transition-all"
//                         />
//                       </div>
//                       {errors.resume && (
//                         <p className="text-xs text-red-500 flex items-center gap-1">
//                           <span>⚠</span> {errors.resume.message}
//                         </p>
//                       )}
//                       <p className="text-xs text-gray-500">PDF, DOC, DOCX (Max 5MB)</p>
//                     </div>

//                     {/* Cover Message */}
//                     <div className="md:col-span-2 flex flex-col gap-1.5">
//                       <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
//                         Cover Message <span className="text-gray-400">(Optional)</span>
//                       </label>
//                       <textarea
//                         rows={4}
//                         placeholder="Briefly describe your experience, skills, and why you'd like to join Vardaan..."
//                         maxLength={1000}
//                         {...register("message", {
//                           minLength: { value: 10, message: "Message must be at least 10 characters" },
//                           maxLength: { value: 1000, message: "Message cannot exceed 1000 characters" },
//                         })}
//                         className={`${fieldClass(!!errors.message, !!touchedFields.message)} resize-none`}
//                       />
//                       <div className="flex justify-between items-center">
//                         <span className="text-xs text-gray-400">
//                           {errors.message && <span className="text-red-500">⚠ {errors.message.message}</span>}
//                         </span>
//                         <span className="text-xs text-gray-400">
//                           {messageValue?.length ?? 0}/1000 characters
//                         </span>
//                       </div>
//                     </div>
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={submitting || done}
//                     className={`mt-8 w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-300
//                       ${submitting || done
//                         ? "bg-gray-300 text-gray-500 cursor-not-allowed"
//                         : "bg-gradient-to-r from-[#212261] to-[#0da89e] hover:from-[#0da89e] hover:to-[#212261] text-white cursor-pointer shadow-lg hover:shadow-xl active:scale-[0.98]"
//                       }`}
//                   >
//                     {submitting ? (
//                       <span className="flex items-center justify-center gap-2">
//                         <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
//                           <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                           <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                         </svg>
//                         Submitting Application...
//                       </span>
//                     ) : done ? (
//                       "✓ Application Submitted!"
//                     ) : (
//                       "Submit Application →"
//                     )}
//                   </button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import React, { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";

const JOBS = [
  {
    title: "Embedded Systems Engineer",
    dept: "R&D / Engineering",
    loc: "Noida, UP",
    type: "Full-time",
    description: "Design and develop embedded systems for railway electronics, working with microcontrollers, RTOS, and communication protocols.",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLScGSzJOtyRl1tAv7oBQzhf1aBiD0M0EdqLH2c3wD2vkb83TBQ/viewform",
  },
  {
    title: "Frontend Web Developer",
    dept: "IT / Product Development",
    loc: "Noida, UP",
    type: "Full-time",
    description: "Build responsive web applications for railway management systems using React, Next.js, and modern UI frameworks.",
    applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLScGSzJOtyRl1tAv7oBQzhf1aBiD0M0EdqLH2c3wD2vkb83TBQ/viewform",
  },
];

type FormData = {
  fullname: string;
  email: string;
  phone: string;
  subject: string;
  message?: string;
  resume: FileList;
  formType: string;
};

const POSITIONS = [
  "Embedded Systems Engineer",
  "Frontend Web Developer",
  "Other / General Application",
];

const STATS = [
  { value: "50+", label: "Team Members" },
  { value: "10+", label: "Years Innovation" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support Available" },
];

export default function CareerPage() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [visible, setVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsAnimate, setStatsAnimate] = useState(false);

  useEffect(() => {
    setVisible(true);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsAnimate(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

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
      const formData = new FormData();
      
      formData.append("fullname", data.fullname);
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("subject", data.subject);
      formData.append("formType", "career");
      if (data.message) formData.append("message", data.message);
      formData.append("resume", data.resume[0]);

      await fetch(
        "https://script.google.com/macros/s/AKfycbxE3MjGW5MKlvD5YicgSaXv_SGofS59tKNromUmUxd3x4BbPVxcBLAdvFCqKVTVP0Cn/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: formData,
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
    `w-full px-4 py-3 text-sm text-gray-800 rounded-xl border-2 bg-white outline-none transition-all duration-200 placeholder:text-gray-400
    ${hasError
      ? "border-red-400 focus:border-red-500 bg-red-50"
      : isTouched && !hasError
      ? "border-[#0da89e] focus:border-[#0da89e]"
      : "border-gray-200 focus:border-[#212261]"
    }`;

  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0f2a4e] via-[#1a3a6b] to-[#0da89e] text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-white/5 animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-white/5 animate-pulse delay-1000"></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-white/5 animate-pulse delay-700"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 lg:py-32">
          <div className={`text-center transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#0da89e] rounded-full animate-pulse"></span>
              <span className="text-xs font-semibold uppercase tracking-wider">We're Hiring</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
              Join Our Team
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Build the future of railway technology with Vardaan Electronics
            </p>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" fill="white" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className={`text-center transition-all duration-700 transform ${
                  statsAnimate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="text-3xl md:text-4xl font-bold text-[#0da89e] mb-2">{stat.value}</div>
                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className={`text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Careers</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#212261] mt-2 mb-6">
              Why Join Vardaan?
            </h2>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto mb-8 rounded-full"></div>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Vardaan Electronics Industries Pvt. Ltd. is continually looking for
              creative, energetic, and highly analytical minds to join our R&D and
              production units in Noida. We offer a dynamic work environment where
              innovation and excellence are always encouraged, with opportunities to
              work on cutting-edge railway technology that impacts millions of passengers daily.
            </p>
          </div>
        </div>
      </section>

      {/* Current Openings Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Opportunities</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
              Current Openings
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join our team of technology innovators and help shape the future of railway electronics
            </p>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {JOBS.map((job, index) => (
              <div
                key={index}
                className="group bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-[#0da89e] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#212261] group-hover:text-[#0da89e] transition-colors">
                    {job.title}
                  </h3>
                  <span className="px-3 py-1 bg-[#0da89e]/10 text-[#0da89e] text-xs font-semibold rounded-full">
                    {job.type}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    {job.dept}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {job.loc}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {job.description}
                </p>
                
                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#0da89e] font-semibold text-sm hover:gap-3 transition-all"
                >
                  Apply Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Form Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">Get Started</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
              Submit Your Resume
            </h2>
            <p className="text-gray-600">
              Can't find the right role? Drop us your details and we'll reach out when something fits.
            </p>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-[#212261] to-[#0da89e] px-8 py-6">
              <h3 className="text-xl font-bold text-white">Application Form</h3>
              <p className="text-white/70 text-sm mt-1">
                Fill in your details and attach your resume. We'll get back to you within 5-7 business days.
              </p>
            </div>

            <div className="p-8">
              {/* Success Message */}
              {done && (
                <div className="mb-6 flex items-start gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 px-5 py-4 rounded-xl text-sm">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-bold text-base">Application submitted successfully!</p>
                    <p className="text-emerald-600 text-xs mt-0.5">
                      Thank you! Our HR team will review your application soon.
                    </p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {submitError && (
                <div className="mb-6 flex items-start gap-3 bg-red-50 border border-red-200 text-red-600 px-5 py-4 rounded-xl text-sm">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-bold">Submission failed</p>
                    <p className="text-xs mt-0.5">Please try again or email us at info@vardaanindustries.in</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                  
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rajesh Kumar"
                      {...register("fullname", {
                        required: "Full name is required",
                        minLength: { value: 3, message: "Name must be at least 3 characters" },
                        pattern: { value: /^[a-zA-Z\s'.]+$/, message: "Only letters and spaces allowed" },
                      })}
                      className={fieldClass(!!errors.fullname, !!touchedFields.fullname)}
                    />
                    {errors.fullname && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <span>⚠</span> {errors.fullname.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. rajesh@company.com"
                      {...register("email", {
                        required: "Email address is required",
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                      })}
                      className={fieldClass(!!errors.email, !!touchedFields.email)}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <span>⚠</span> {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-semibold">+91</span>
                      <input
                        type="tel"
                        placeholder="9876543210"
                        maxLength={10}
                        {...register("phone", {
                          required: "Phone number is required",
                          pattern: { value: /^[6-9]\d{9}$/, message: "Enter a valid 10-digit Indian mobile number" },
                        })}
                        className={`${fieldClass(!!errors.phone, !!touchedFields.phone)} pl-12`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <span>⚠</span> {errors.phone.message}
                      </p>
                    )}
                  </div>

                  {/* Position */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
                      Position Applying For <span className="text-red-500">*</span>
                    </label>
                    <select
                      {...register("subject", { required: "Please select a position" })}
                      className={`${fieldClass(!!errors.subject, !!touchedFields.subject)} appearance-none cursor-pointer bg-white`}
                    >
                      <option value="">Select a position…</option>
                      {POSITIONS.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <span>⚠</span> {errors.subject.message}
                      </p>
                    )}
                  </div>

                  {/* Resume Upload */}
                  <div className="md:col-span-2 flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
                      Upload Resume <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      {...register("resume", {
                        required: "Please upload your resume",
                        validate: (files) => {
                          const file = files?.[0];
                          if (file?.size > 5 * 1024 * 1024) return "File size must be less than 5MB";
                          return true;
                        },
                      })}
                      className="w-full px-4 py-2.5 text-sm text-gray-600 rounded-xl border-2 border-gray-200 bg-white file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#0da89e] file:text-white hover:file:bg-[#0b8a7f] file:cursor-pointer transition-all"
                    />
                    {errors.resume && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <span>⚠</span> {errors.resume.message}
                      </p>
                    )}
                    <p className="text-xs text-gray-500">PDF, DOC, DOCX (Max 5MB)</p>
                  </div>

                  {/* Cover Message */}
                  <div className="md:col-span-2 flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#212261]">
                      Cover Message <span className="text-gray-400">(Optional)</span>
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Briefly describe your experience, skills, and why you'd like to join Vardaan..."
                      maxLength={1000}
                      {...register("message", {
                        minLength: { value: 10, message: "Message must be at least 10 characters" },
                        maxLength: { value: 1000, message: "Message cannot exceed 1000 characters" },
                      })}
                      className={`${fieldClass(!!errors.message, !!touchedFields.message)} resize-none`}
                    />
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-400">
                        {errors.message && <span className="text-red-500">⚠ {errors.message.message}</span>}
                      </span>
                      <span className="text-xs text-gray-400">
                        {messageValue?.length ?? 0}/1000 characters
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || done}
                  className={`mt-8 w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-300
                    ${submitting || done
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-gradient-to-r from-[#212261] to-[#0da89e] hover:from-[#0da89e] hover:to-[#212261] text-white cursor-pointer shadow-lg hover:shadow-xl active:scale-[0.98]"
                    }`}
                >
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting Application...
                    </span>
                  ) : done ? (
                    "✓ Application Submitted!"
                  ) : (
                    "Submit Application →"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#0f2a4e] to-[#1a3a6b] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Don't See Your Dream Role?
          </h2>
          <p className="text-white/70 mb-6">
            We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <a
            href="mailto:careers@vardaanindustries.in"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#0da89e] hover:bg-[#0b8a7f] text-white rounded-xl font-semibold transition-all"
          >
            Email Us Directly
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}