// "use client";

// import React, { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";

// type FormData = {
//   fullname: string;
//   email: string;
//   phone: string;
//   subject: string;
//   message: string;
// };

// type MessageType = "Enquiry" | "Complaint";

// type AppsScriptResult = {
//   type: "contact-form-result";
//   token: string;
//   success: boolean;
//   message?: string;
// };

// const appsScriptUrl =
//   "https://script.google.com/macros/s/AKfycbz550Gj8U1i4ATGyWAl1pdIY9_rE1LIrTYgDdnmZJBkQaDlXs6cA2UaP2HT2Z_KJGua/exec";

// const isAppsScriptResult = (value: unknown): value is AppsScriptResult =>
//   typeof value === "object" &&
//   value !== null &&
//   "type" in value &&
//   value.type === "contact-form-result" &&
//   "token" in value &&
//   typeof value.token === "string" &&
//   "success" in value &&
//   typeof value.success === "boolean" &&
//   (!("message" in value) || typeof value.message === "string");

// const submitToAppsScript = (data: FormData, type: MessageType) =>
//   new Promise<AppsScriptResult>((resolve, reject) => {
//     const frame = document.querySelector<HTMLIFrameElement>(
//       'iframe[name="contactAppsScriptFrame"]'
//     );

//     if (!frame?.name) {
//       reject(new Error("The Apps Script response frame is unavailable."));
//       return;
//     }

//     const token = window.crypto.randomUUID();
//     const form = document.createElement("form");
//     form.method = "POST";
//     form.action = appsScriptUrl;
//     form.target = frame.name;
//     form.style.display = "none";

//     const fields = { ...data, type, _token: token };
//     Object.entries(fields).forEach(([name, value]) => {
//       const input = document.createElement("input");
//       input.type = "hidden";
//       input.name = name;
//       input.value = value;
//       form.appendChild(input);
//     });

//     let timeoutId = 0;
//     const cleanup = () => {
//       window.clearTimeout(timeoutId);
//       window.removeEventListener("message", handleMessage);
//       form.remove();
//     };

//     const handleMessage = (event: MessageEvent<unknown>) => {
//       if (
//         (event.origin !== "https://script.googleusercontent.com" &&
//           event.origin !== "https://script.google.com") ||
//         !isAppsScriptResult(event.data) ||
//         event.data.token !== token
//       ) {
//         return;
//       }

//       cleanup();
//       if (event.data.success) {
//         resolve(event.data);
//       } else {
//         reject(new Error(event.data.message || "Submission failed"));
//       }
//     };

//     timeoutId = window.setTimeout(() => {
//       cleanup();
//       reject(
//         new Error(
//           "Apps Script did not respond. Confirm its deployment is public and the iframe response code is deployed."
//         )
//       );
//     }, 20000);

//     window.addEventListener("message", handleMessage);
//     document.body.appendChild(form);

//     try {
//       form.submit();
//     } catch (error) {
//       cleanup();
//       reject(
//         error instanceof Error
//           ? error
//           : new Error("Unable to submit your message.")
//       );
//     }
//   });

// const initialValues: FormData = {
//   fullname: "",
//   email: "",
//   phone: "",
//   subject: "",
//   message: "",
// };

// const getSubmitErrorMessage = (error: unknown) => {
//   if (
//     error instanceof Error &&
//     error.message === "Please provide all required fields"
//   ) {
//     return "Please complete all required fields and try again.";
//   }

//   if (error instanceof Error && error.message.includes("did not respond")) {
//     return "We couldn't confirm your submission. Please contact us before trying again to avoid a duplicate message.";
//   }

//   return "We couldn't send your message. Please try again later or email info@vardaanindustries.in.";
// };

// export default function ContactUsPage() {
//   const [visible, setVisible] = useState(false);
//   const [messageType, setMessageType] = useState<MessageType>("Enquiry");
//   const [submitted, setSubmitted] = useState(false);
//   const [submitError, setSubmitError] = useState("");

//   useEffect(() => {
//     setVisible(true);
//   }, []);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     clearErrors,
//     formState: { errors, isSubmitting },
//   } = useForm<FormData>({
//     defaultValues: initialValues,
//   });


// const handleFormSubmit = async (data: FormData) => {
//   setSubmitError("");
//   setSubmitted(false);

//   try {
//     const submissionOutcome = submitToAppsScript(data, messageType).then(
//       (result) => ({ result }),
//       (error: unknown) => ({ error })
//     );

//     await new Promise<void>((resolve) => {
//       window.setTimeout(resolve, 5000);
//     });

//     const outcome = await submissionOutcome;
//     if ("error" in outcome) {
//       throw outcome.error;
//     }

//     setSubmitted(true);
//     reset(initialValues);

//     window.setTimeout(() => {
//       setSubmitted(false);
//     }, 5000);

//   } catch (error) {
//     console.error("Google Apps Script Error:", error);
//     setSubmitError(getSubmitErrorMessage(error));
//   }
// };

//   const changeMessageType = (type: MessageType) => {
//     setMessageType(type);
//     setSubmitted(false);
//     setSubmitError("");
//     clearErrors();
//   };

//   const inputClass =
//     "w-full rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-900 outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#0da89e]";

//   return (
//     <div className="min-h-screen overflow-x-hidden bg-white font-sans">
//       {/* Hero */}
//       <section className="relative flex h-[55vh] min-h-[360px] items-center justify-center overflow-hidden sm:h-[60vh] md:h-[70vh]">
//         <div className="absolute inset-0">
//           <img
//             src="/resources/Customers/background.jpg"
//             alt="Contact Us Background"
//             className="h-full w-full object-cover"
//             onError={(e) => {
//               e.currentTarget.src =
//                 "https://images.unsplash.com/photo-1578575437130-527eed3abb74?auto=format&fit=crop&w=2070&q=80";
//             }}
//           />
//           <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a4e]/60 via-[#1a3a6b]/30 to-[#0da89e]/20" />
//         </div>

//         <div
//           className={`relative z-10 mx-auto px-4 text-center transition-all duration-1000 sm:px-6 ${
//             visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
//           }`}
//         >
//           <div className="mb-5 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs tracking-widest text-white backdrop-blur-md sm:mb-6 sm:px-6 sm:text-sm">
//             GET IN TOUCH
//           </div>
//           <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:mb-6 sm:text-4xl md:text-6xl lg:text-7xl">
//             How Can We Help?
//           </h1>
//           <p className="mx-auto max-w-2xl px-2 text-sm leading-relaxed text-gray-200 sm:text-lg md:text-xl">
//             Have questions about our railway electronics solutions? Our team is
//             here to assist you with expert guidance and support.
//           </p>
//         </div>

//         <div className="absolute bottom-5 left-1/2 -translate-x-1/2 animate-bounce sm:bottom-8">
//           <svg
//             className="h-5 w-5 text-white sm:h-6 sm:w-6"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//             aria-hidden="true"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M19 14l-7 7m0 0l-7-7m7 7V3"
//             />
//           </svg>
//         </div>
//       </section>

//       {/* Contact information and message form */}
//       <section className="bg-white py-12 md:py-16">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="mb-10 text-center">
//             <span className="text-sm font-semibold uppercase tracking-wider text-[#0da89e]">
//               Reach Out To Us
//             </span>
//             <h2 className="mt-2 mb-4 text-3xl font-bold text-[#212261] md:text-4xl">
//               Let&apos;s Start a Conversation
//             </h2>
//             <p className="mx-auto max-w-2xl text-gray-600">
//               Whether you have a question about our products, need technical
//               support, or want to discuss a partnership — we&apos;re just a
//               message away.
//             </p>
//             <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#0da89e]" />
//           </div>

//           {/* Two-column layout: contact details on the left, form on the right */}
//           <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
//             <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 shadow-sm sm:p-4">
//               <div className="mb-2">
//                 <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0da89e]">
//                   About Us
//                 </span>
//                 <h3 className="mt-1 text-xl font-bold text-[#212261]">
//                   Visit or Contact Us
//                 </h3>
//                 <p className="mt-1 text-xs leading-relaxed text-gray-600">
//                   Connect with Vardaan Electronics Industries Pvt. Ltd. Visit our office, call our
//                   team, or send us an email.
//                 </p>
//               </div>

//               <div className="space-y-2">
//                 <div className="flex items-start gap-3">
//                   <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0da89e]/10 text-[#0da89e]">
//                     <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
//                       <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                       <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h4 className="mb-0.5 text-xs font-bold text-[#212261]">Visit Us</h4>
//                     <p className="text-xs leading-relaxed text-gray-600">
//                       Vardaan Electronics Industries Pvt. Ltd.
//                       <br />
//                       A-184, Sector 63, Noida,
//                       <br />
//                       Uttar Pradesh, 201301, India
//                     </p>
//                   </div>
//                 </div>

//                 <div className="h-px bg-gray-200" />

//                 <div className="flex items-start gap-3">
//                   <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#212261]/10 text-[#212261]">
//                     <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
//                       <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h4 className="mb-0.5 text-xs font-bold text-[#212261]">Call Us</h4>
//                     <a
//                       href="tel:+919971598932"
//                       className="block text-xs text-gray-600 transition-colors hover:text-[#0da89e]"
//                     >
//                       +91-9971598932
//                     </a>
//                     <p className="mt-0.5 text-[11px] text-gray-400">
//                       Mon-Fri, 9AM to 6PM
//                     </p>
//                   </div>
//                 </div>

//                 <div className="h-px bg-gray-200" />

//                 <div className="flex items-start gap-3">
//                   <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0da89e]/10 text-[#0da89e]">
//                     <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
//                       <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h4 className="mb-0.5 text-xs font-bold text-[#212261]">Email Us</h4>
//                     <a
//                       href="mailto:info@vardaanindustries.in"
//                       className="text-xs text-gray-600 transition-colors hover:text-[#0da89e]"
//                     >
//                       info@vardaanindustries.in
//                     </a>
//                     <p className="mt-0.5 text-[11px] text-gray-400">
//                       Response within 24 hours
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Enquiry / Complaint form */}
//             <form
//               onSubmit={handleSubmit(handleFormSubmit)}
//               className="rounded-xl border border-gray-100 bg-white p-3 shadow-lg sm:p-4"
//             >
//               <div className="mb-2">
//                 <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0da89e]">
//                   Send Us a Message
//                 </span>
//                 <h3 className="mt-1 text-lg font-bold text-[#212261]">
//                   {messageType === "Enquiry" ? "Send an Enquiry" : "Register a Complaint"}
//                 </h3>
//               </div>

//               <div className="mb-3 grid grid-cols-2 rounded-lg bg-gray-100 p-1">
//                 {(["Enquiry", "Complaint"] as MessageType[]).map((type) => (
//                   <button
//                     key={type}
//                     type="button"
//                     onClick={() => changeMessageType(type)}
//                     aria-pressed={messageType === type}
//                     className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
//                       messageType === type
//                         ? "bg-[#212261] text-white shadow"
//                         : "text-gray-600 hover:bg-white hover:text-[#212261]"
//                     }`}
//                   >
//                     {type}
//                   </button>
//                 ))}
//               </div>

//               <div className="grid grid-cols-1 gap-x-3 gap-y-2 sm:grid-cols-2">
//                 <div>
//                   <label htmlFor="fullname" className="mb-0.5 block text-[11px] font-medium text-gray-700">
//                     Full Name <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     id="fullname"
//                     type="text"
//                     placeholder="Your Full Name"
//                     className={inputClass}
//                     {...register("fullname", {
//                       required: "Full name is required",
//                       pattern: {
//                         value: /^[A-Za-z\s]+$/,
//                         message: "Only letters allowed",
//                       },
//                       minLength: {
//                         value: 3,
//                         message: "Minimum 3 characters",
//                       },
//                     })}
//                   />
//                   {errors.fullname && <p className="mt-1 text-xs text-red-500">{errors.fullname.message}</p>}
//                 </div>

//                 <div>
//                   <label htmlFor="email" className="mb-0.5 block text-[11px] font-medium text-gray-700">
//                     Email Address <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     id="email"
//                     type="email"
//                     placeholder="Your Email Address"
//                     className={inputClass}
//                     {...register("email", {
//                       required: "Email is required",
//                       pattern: {
//                         value: /^\S+@\S+$/i,
//                         message: "Invalid email",
//                       },
//                     })}
//                   />
//                   {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
//                 </div>

//                 <div>
//                   <label htmlFor="phone" className="mb-0.5 block text-[11px] font-medium text-gray-700">
//                     Phone Number <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     id="phone"
//                     type="tel"
//                     inputMode="numeric"
//                     maxLength={10}
//                     placeholder="Your Phone Number"
//                     className={inputClass}
//                     {...register("phone", {
//                       required: "Phone number is required",
//                       minLength: {
//                         value: 10,
//                         message: "Must be 10 digits",
//                       },
//                       maxLength: {
//                         value: 10,
//                         message: "Must be 10 digits",
//                       },
//                       pattern: {
//                         value: /^[0-9]{10}$/,
//                         message: "Enter a valid 10-digit number",
//                       },
//                     })}
//                   />
//                   {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
//                 </div>

//                 <div>
//                   <label htmlFor="subject" className="mb-0.5 block text-[11px] font-medium text-gray-700">
//                     Subject <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     id="subject"
//                     type="text"
//                     placeholder={messageType === "Enquiry" ? "Enquiry subject" : "Complaint subject"}
//                     className={inputClass}
//                     {...register("subject", {
//                       required: "Subject is required",
//                       minLength: {
//                         value: 5,
//                         message: "Minimum 5 characters",
//                       },
//                     })}
//                   />
//                   {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>}
//                 </div>

//                 <div className="sm:col-span-2">
//                   <label htmlFor="message" className="mb-0.5 block text-[11px] font-medium text-gray-700">
//                     Message <span className="text-red-500">*</span>
//                   </label>
//                   <textarea
//                     id="message"
//                     rows={2}
//                     placeholder={messageType === "Enquiry" ? "Describe your enquiry..." : "Describe your complaint..."}
//                     className={`${inputClass} resize-y`}
//                     {...register("message", {
//                       required: "Message is required",
//                       minLength: {
//                         value: 10,
//                         message: "Please enter at least 10 characters",
//                       },
//                     })}
//                   />
//                   {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
//                 </div>

//                 {submitError && (
//                   <p
//                     role="alert"
//                     className="text-sm text-red-600 sm:col-span-2"
//                   >
//                     {submitError}
//                   </p>
//                 )}

//                 {submitted && (
//                   <p
//                     role="status"
//                     aria-live="polite"
//                     className="text-sm text-green-700 sm:col-span-2"
//                   >
//                     {messageType === "Enquiry"
//                       ? "Enquiry sent successfully."
//                       : "Complaint sent successfully."}
//                   </p>
//                 )}

//                 <button
//                   type="submit"
//                   disabled={isSubmitting || submitted}
//                   aria-busy={isSubmitting}
//                   className="sm:col-span-2 w-full cursor-pointer rounded-lg bg-gradient-to-r from-[#212261] to-[#0da89e] py-2 text-xs font-bold text-white shadow-md transition-all duration-300 hover:from-[#0da89e] hover:to-[#212261] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   {submitted
//                     ? "✓ Sent"
//                     : isSubmitting
//                       ? "Sending message..."
//                       : messageType === "Enquiry"
//                         ? "Send Enquiry"
//                         : "Submit Complaint"}
//                 </button>
//               </div>
//             </form>
//             <iframe
//               name="contactAppsScriptFrame"
//               title="Contact form submission response"
//               aria-hidden="true"
//               tabIndex={-1}
//               className="hidden"
//             />
//           </div>

//           {/* Full-width map below both columns */}
//           <div className="mt-8 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-lg">
//             <div className="flex flex-col gap-1 border-b border-gray-200 px-5 py-4 sm:px-6">
//               <h3 className="flex items-center gap-2 font-bold text-[#212261]">
//                 <svg className="h-5 w-5 text-[#0da89e]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//                 </svg>
//                 Find Us Here
//               </h3>
//               <p className="text-xs text-gray-500">
//                 A-184, Sector 63, Noida, Uttar Pradesh
//               </p>
//             </div>
//             <div className="h-[280px] w-full sm:h-[320px] md:h-[360px]">
//               <iframe
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2829901667606!2d77.37559407550037!3d28.621279475670864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef40a16efab9%3A0x8ff606bb0545b36f!2sVardaan%20Electronics%20Industries%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1752839118506!5m2!1sen!2sin"
//                 width="100%"
//                 height="100%"
//                 style={{ border: 0 }}
//                 allowFullScreen
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 className="h-full w-full"
//                 title="Vardaan Electronics Location Map"
//               />
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }



"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

type FormData = {
  fullname: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type MessageType = "Enquiry" | "Complaint";

type AppsScriptResult = {
  type: "contact-form-result";
  token: string;
  success: boolean;
  message?: string;
};

const appsScriptUrl =
  "https://script.google.com/macros/s/AKfycbz550Gj8U1i4ATGyWAl1pdIY9_rE1LIrTYgDdnmZJBkQaDlXs6cA2UaP2HT2Z_KJGua/exec";

const isAppsScriptResult = (value: unknown): value is AppsScriptResult =>
  typeof value === "object" &&
  value !== null &&
  "type" in value &&
  value.type === "contact-form-result" &&
  "token" in value &&
  typeof value.token === "string" &&
  "success" in value &&
  typeof value.success === "boolean" &&
  (!("message" in value) || typeof value.message === "string");

const submitToAppsScript = (data: FormData, type: MessageType) =>
  new Promise<AppsScriptResult>((resolve, reject) => {
    const frame = document.querySelector<HTMLIFrameElement>(
      'iframe[name="contactAppsScriptFrame"]'
    );

    if (!frame?.name) {
      reject(new Error("The Apps Script response frame is unavailable."));
      return;
    }

    const token = window.crypto.randomUUID();
    const form = document.createElement("form");
    form.method = "POST";
    form.action = appsScriptUrl;
    form.target = frame.name;
    form.style.display = "none";

    const fields = { ...data, type, _token: token };
    Object.entries(fields).forEach(([name, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    });

    let timeoutId = 0;
    const cleanup = () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("message", handleMessage);
      form.remove();
    };

    const handleMessage = (event: MessageEvent<unknown>) => {
      if (
        (event.origin !== "https://script.googleusercontent.com" &&
          event.origin !== "https://script.google.com") ||
        !isAppsScriptResult(event.data) ||
        event.data.token !== token
      ) {
        return;
      }

      cleanup();
      if (event.data.success) {
        resolve(event.data);
      } else {
        reject(new Error(event.data.message || "Submission failed"));
      }
    };

    timeoutId = window.setTimeout(() => {
      cleanup();
      reject(new Error("Apps Script did not respond."));
    }, 20000);

    window.addEventListener("message", handleMessage);
    document.body.appendChild(form);

    try {
      form.submit();
    } catch (error) {
      cleanup();
      reject(
        error instanceof Error
          ? error
          : new Error("Unable to submit your message.")
      );
    }
  });

// Runs in the background. Errors are logged to the console only.
const sendInBackground = async (data: FormData, type: MessageType) => {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      await submitToAppsScript(data, type);
      return;
    } catch (error) {
      console.error(`${type} submission attempt ${attempt} failed:`, error);
    }
  }
};

const initialValues: FormData = {
  fullname: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function ContactUsPage() {
  const [visible, setVisible] = useState(false);
  const [messageType, setMessageType] = useState<MessageType>("Enquiry");
  const [sentType, setSentType] = useState<MessageType>("Enquiry");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues: initialValues,
  });

  const handleFormSubmit = async (data: FormData) => {
    const type = messageType;
    setSubmitted(false);

    void sendInBackground(data, type); // don't wait for the result

    await new Promise<void>((resolve) => window.setTimeout(resolve, 5000));

    setSentType(type);
    setSubmitted(true);
    reset(initialValues);
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  const changeMessageType = (type: MessageType) => {
    setMessageType(type);
    setSubmitted(false);
    clearErrors();
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-900 outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#0da89e]";

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans">
      {/* Hero */}
      <section className="relative flex h-[55vh] min-h-[360px] items-center justify-center overflow-hidden sm:h-[60vh] md:h-[70vh]">
        <div className="absolute inset-0">
          <img
            src="/resources/Customers/background.jpg"
            alt="Contact Us Background"
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1578575437130-527eed3abb74?auto=format&fit=crop&w=2070&q=80";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a4e]/60 via-[#1a3a6b]/30 to-[#0da89e]/20" />
        </div>

        <div
          className={`relative z-10 mx-auto px-4 text-center transition-all duration-1000 sm:px-6 ${
            visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="mb-5 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs tracking-widest text-white backdrop-blur-md sm:mb-6 sm:px-6 sm:text-sm">
            GET IN TOUCH
          </div>
          <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:mb-6 sm:text-4xl md:text-6xl lg:text-7xl">
            How Can We Help?
          </h1>
          <p className="mx-auto max-w-2xl px-2 text-sm leading-relaxed text-gray-200 sm:text-lg md:text-xl">
            Have questions about our railway electronics solutions? Our team is
            here to assist you with expert guidance and support.
          </p>
        </div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 animate-bounce sm:bottom-8">
          <svg
            className="h-5 w-5 text-white sm:h-6 sm:w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Contact information and message form */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#0da89e]">
              Reach Out To Us
            </span>
            <h2 className="mt-2 mb-4 text-3xl font-bold text-[#212261] md:text-4xl">
              Let&apos;s Start a Conversation
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              Whether you have a question about our products, need technical
              support, or want to discuss a partnership — we&apos;re just a
              message away.
            </p>
            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#0da89e]" />
          </div>

          {/* Two-column layout: contact details on the left, form on the right */}
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 shadow-sm sm:p-4">
              <div className="mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0da89e]">
                  About Us
                </span>
                <h3 className="mt-1 text-xl font-bold text-[#212261]">
                  Visit or Contact Us
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-600">
                  Connect with Vardaan Electronics Industries Pvt. Ltd. Visit our office, call our
                  team, or send us an email.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0da89e]/10 text-[#0da89e]">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="mb-0.5 text-xs font-bold text-[#212261]">Visit Us</h4>
                    <p className="text-xs leading-relaxed text-gray-600">
                      Vardaan Electronics Industries Pvt. Ltd.
                      <br />
                      A-184, Sector 63, Noida,
                      <br />
                      Uttar Pradesh, 201301, India
                    </p>
                  </div>
                </div>

                <div className="h-px bg-gray-200" />

                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#212261]/10 text-[#212261]">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="mb-0.5 text-xs font-bold text-[#212261]">Call Us</h4>
                    <a
                      href="tel:+919971598932"
                      className="block text-xs text-gray-600 transition-colors hover:text-[#0da89e]"
                    >
                      +91-9971598932
                    </a>
                    <p className="mt-0.5 text-[11px] text-gray-400">
                      Mon-Fri, 9AM to 6PM
                    </p>
                  </div>
                </div>

                <div className="h-px bg-gray-200" />

                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0da89e]/10 text-[#0da89e]">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="mb-0.5 text-xs font-bold text-[#212261]">Email Us</h4>
                    <a
                      href="mailto:info@vardaanindustries.in"
                      className="text-xs text-gray-600 transition-colors hover:text-[#0da89e]"
                    >
                      info@vardaanindustries.in
                    </a>
                    <p className="mt-0.5 text-[11px] text-gray-400">
                      Response within 24 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enquiry / Complaint form */}
            <form
              onSubmit={handleSubmit(handleFormSubmit)}
              className="rounded-xl border border-gray-100 bg-white p-3 shadow-lg sm:p-4"
            >
              <div className="mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0da89e]">
                  Send Us a Message
                </span>
                <h3 className="mt-1 text-lg font-bold text-[#212261]">
                  {messageType === "Enquiry" ? "Send an Enquiry" : "Register a Complaint"}
                </h3>
              </div>

              <div className="mb-3 grid grid-cols-2 rounded-lg bg-gray-100 p-1">
                {(["Enquiry", "Complaint"] as MessageType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => changeMessageType(type)}
                    disabled={isSubmitting}
                    aria-pressed={messageType === type}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
                      messageType === type
                        ? "bg-[#212261] text-white shadow"
                        : "text-gray-600 hover:bg-white hover:text-[#212261]"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-x-3 gap-y-2 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullname" className="mb-0.5 block text-[11px] font-medium text-gray-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullname"
                    type="text"
                    placeholder="Your Full Name"
                    className={inputClass}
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
                  />
                  {errors.fullname && <p className="mt-1 text-xs text-red-500">{errors.fullname.message}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="mb-0.5 block text-[11px] font-medium text-gray-700">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Your Email Address"
                    className={inputClass}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: "Invalid email",
                      },
                    })}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-0.5 block text-[11px] font-medium text-gray-700">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="Your Phone Number"
                    className={inputClass}
                    {...register("phone", {
                      required: "Phone number is required",
                      minLength: {
                        value: 10,
                        message: "Must be 10 digits",
                      },
                      maxLength: {
                        value: 10,
                        message: "Must be 10 digits",
                      },
                      pattern: {
                        value: /^[0-9]{10}$/,
                        message: "Enter a valid 10-digit number",
                      },
                    })}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
                </div>

                <div>
                  <label htmlFor="subject" className="mb-0.5 block text-[11px] font-medium text-gray-700">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder={messageType === "Enquiry" ? "Enquiry subject" : "Complaint subject"}
                    className={inputClass}
                    {...register("subject", {
                      required: "Subject is required",
                      minLength: {
                        value: 5,
                        message: "Minimum 5 characters",
                      },
                    })}
                  />
                  {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-0.5 block text-[11px] font-medium text-gray-700">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={2}
                    placeholder={messageType === "Enquiry" ? "Describe your enquiry..." : "Describe your complaint..."}
                    className={`${inputClass} resize-y`}
                    {...register("message", {
                      required: "Message is required",
                      minLength: {
                        value: 10,
                        message: "Please enter at least 10 characters",
                      },
                    })}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
                </div>

                {submitted && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="text-sm text-green-700 sm:col-span-2"
                  >
                    {sentType === "Enquiry"
                      ? "Enquiry sent successfully."
                      : "Complaint sent successfully."}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || submitted}
                  aria-busy={isSubmitting}
                  className="sm:col-span-2 w-full cursor-pointer rounded-lg bg-gradient-to-r from-[#212261] to-[#0da89e] py-2 text-xs font-bold text-white shadow-md transition-all duration-300 hover:from-[#0da89e] hover:to-[#212261] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {submitted
                    ? "✓ Sent"
                    : isSubmitting
                      ? "Sending message..."
                      : messageType === "Enquiry"
                        ? "Send Enquiry"
                        : "Submit Complaint"}
                </button>
              </div>
            </form>
            <iframe
              name="contactAppsScriptFrame"
              title="Contact form submission response"
              aria-hidden="true"
              tabIndex={-1}
              className="hidden"
            />
          </div>

          {/* Full-width map below both columns */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-lg">
            <div className="flex flex-col gap-1 border-b border-gray-200 px-5 py-4 sm:px-6">
              <h3 className="flex items-center gap-2 font-bold text-[#212261]">
                <svg className="h-5 w-5 text-[#0da89e]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Find Us Here
              </h3>
              <p className="text-xs text-gray-500">
                A-184, Sector 63, Noida, Uttar Pradesh
              </p>
            </div>
            <div className="h-[280px] w-full sm:h-[320px] md:h-[360px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2829901667606!2d77.37559407550037!3d28.621279475670864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef40a16efab9%3A0x8ff606bb0545b36f!2sVardaan%20Electronics%20Industries%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1752839118506!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full"
                title="Vardaan Electronics Location Map"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}