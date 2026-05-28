// // "use client";

// // import React, { useState } from "react";

// // export default function ContactUsPage() {
// //   const [formState, setFormState] = useState({
// //     fullname: "",
// //     email: "",
// //     phone: "",
// //     subject: "",
// //     message: "",
// //   });
// //   const [submitted, setSubmitted] = useState(false);

// //   const handleSubmit = async (e: React.FormEvent) => {
// //   e.preventDefault();

// //   try {
// //     setSubmitted(true);

// //      await fetch(
// //       "https://script.google.com/macros/s/AKfycbxE3MjGW5MKlvD5YicgSaXv_SGofS59tKNromUmUxd3x4BbPVxcBLAdvFCqKVTVP0Cn/exec",
// //       {
// //         method: "POST",
// //         mode: "no-cors", // Required for Apps Script
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify(formState),
// //       }
// //     );

// //     // const result = await response.json();

// //     // console.log("Success:", result);

// //     // Reset Form
// //     setFormState({
// //       fullname: "",
// //       email: "",
// //       phone: "",
// //       subject: "",
// //       message: "",
// //     });

// //     setTimeout(() => {
// //       setSubmitted(false);
// //     }, 3000);

// //   } catch (error) {
// //     console.error("Error submitting form:", error);
// //     setSubmitted(false);
// //     alert("Something went wrong!");
// //   }
// // };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
// //       <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl p-6 sm:p-10 md:p-12">
// //         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
// //           {/* Left Side: Contact Information & Form */}
// //           <div className="col-span-1 lg:col-span-5 flex flex-col justify-between">
// //             <div>
// //               <h2 className="text-3xl font-extrabold text-[#212261] tracking-tight mb-2 border-l-4 border-[#0da89e] pl-3 uppercase">
// //                 Contact Us
// //               </h2>
// //               <p className="text-sm text-gray-500 mb-8">Get in touch with our team for questions or inquiries.</p>

// //               {/* Info Rows */}
// //               <div className="space-y-6 text-sm text-gray-700">
// //                 <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
// //                   <span className="text-lg mt-0.5">📍</span>
// //                   <div>
// //                     <h4 className="font-bold text-gray-900 mb-0.5">Address</h4>
// //                     <p className="leading-relaxed">
// //                       Vardaan Electronics Industries Pvt. Ltd.<br />
// //                       A-184, Sector 63, Noida,<br />
// //                       Uttar Pradesh, 201301, India
// //                     </p>
// //                   </div>
// //                 </div>

// //                 <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#212261]">
// //                   <span className="text-lg">📞</span>
// //                   <div>
// //                     <h4 className="font-bold text-gray-900 mb-0.5">Phone</h4>
// //                     <a href="tel:+919971598932" className="hover:underline hover:text-[#0da89e] transition-colors">
// //                       +91-9971598932
// //                     </a>
// //                   </div>
// //                 </div>

// //                 <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
// //                   <span className="text-lg">📧</span>
// //                   <div>
// //                     <h4 className="font-bold text-gray-900 mb-0.5">Email</h4>
// //                     <a href="mailto:info@vardaanindustries.in" className="hover:underline hover:text-[#0da89e] transition-colors">
// //                       info@vardaanindustries.in
// //                     </a>
// //                   </div>
// //                 </div>

               
// //               </div>
// //             </div>

// //             {/* Quick Contact Form */}
// //            <form onSubmit={handleSubmit} className="mt-10 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-inner">
// //   <h3 className="text-base font-bold text-[#212261] mb-4">
// //     Send a Quick Message
// //   </h3>

// //   <div className="space-y-3">
    
// //     <input
// //       type="text"
// //       placeholder="Your Full Name"
// //       value={formState.fullname}
// //       onChange={(e) =>
// //         setFormState({ ...formState, fullname: e.target.value })
// //       }
// //       required
// //       minLength={3}
// //       maxLength={50}
// //       pattern="^[A-Za-z\s]+$"
// //       title="Name should contain only letters"
// //       className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
// //     />

// //     <input
// //       type="email"
// //       placeholder="Your Email Address"
// //       value={formState.email}
// //       onChange={(e) =>
// //         setFormState({ ...formState, email: e.target.value })
// //       }
// //       required
// //       title="Please enter a valid email address"
// //       className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
// //     />

// //     <input
// //       type="tel"
// //       placeholder="Your Phone Number"
// //       value={formState.phone}
// //       onChange={(e) =>
// //         setFormState({ ...formState, phone: e.target.value })
// //       }
// //       required
// //       pattern="[0-9]{10}"
// //       maxLength={10}
// //       title="Phone number must be 10 digits"
// //       className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
// //     />

// //     <input
// //       type="text"
// //       placeholder="Subject"
// //       value={formState.subject}
// //       onChange={(e) =>
// //         setFormState({ ...formState, subject: e.target.value })
// //       }
// //       required
// //       minLength={5}
// //       maxLength={100}
// //       title="Subject must be between 5 to 100 characters"
// //       className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
// //     />

// //     <textarea
// //       placeholder="Your Message"
// //       rows={3}
// //       value={formState.message}
// //       onChange={(e) =>
// //         setFormState({ ...formState, message: e.target.value })
// //       }
// //       required
// //       minLength={10}
// //       maxLength={500}
// //       title="Message must be between 10 to 500 characters"
// //       className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black resize-none"
// //     />

// //     <button
// //       type="submit"
// //       disabled={submitted}
// //       className="w-full py-2 bg-[#212261] hover:bg-[#0da89e] text-white text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer disabled:bg-gray-400"
// //     >
// //       {submitted ? "✓ Sent Successfully" : "Send Inquiry"}
// //     </button>

// //   </div>
// // </form>
// //           </div>

// //           {/* Right Side: Map */}
// //           <div className="col-span-1 lg:col-span-7 flex flex-col">
// //             <div className="w-full h-full min-h-[300px] sm:min-h-[450px] lg:min-h-0 rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex">
// //               <iframe
// //                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2829901667606!2d77.37559407550037!3d28.621279475670864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef40a16efab9%3A0x8ff606bb0545b36f!2sVardaan%20Electronics%20Industries%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1752839118506!5m2!1sen!2sin"
// //                 width="100%"
// //                 height="100%"
// //                 style={{ border: 0 }}
// //                 allowFullScreen={true}
// //                 loading="lazy"
// //                 referrerPolicy="no-referrer-when-downgrade"
// //                 className="w-full h-full min-h-[300px] sm:min-h-[450px]"
// //               />
// //             </div>
// //           </div>

// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import React, { useState } from "react";
// import { useForm } from "react-hook-form";

// type FormData = {
//   fullname: string;
//   email: string;
//   phone: string;
//   subject: string;
//   message: string;
// };

// export default function ContactUsPage() {
//   const [formState, setFormState] = useState({
//     fullname: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });

//   const [submitted, setSubmitted] = useState(false);

//   const {
//     register,
//     handleSubmit: validateSubmit,
//     formState: { errors },
//   } = useForm<FormData>();

//   const handleFormSubmit = async () => {
//     try {
//       setSubmitted(true);

//       await fetch(
//         "https://script.google.com/macros/s/AKfycbxE3MjGW5MKlvD5YicgSaXv_SGofS59tKNromUmUxd3x4BbPVxcBLAdvFCqKVTVP0Cn/exec",
//         {
//           method: "POST",
//           mode: "no-cors",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(formState),
//         }
//       );

//       setFormState({
//         fullname: "",
//         email: "",
//         phone: "",
//         subject: "",
//         message: "",
//       });

//       setTimeout(() => {
//         setSubmitted(false);
//       }, 3000);

//     } catch (error) {
//       console.error("Error submitting form:", error);
//       setSubmitted(false);
//       alert("Something went wrong!");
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

//               <p className="text-sm text-gray-500 mb-8">
//                 Get in touch with our team for questions or inquiries.
//               </p>

//               <div className="space-y-6 text-sm text-gray-700">

//                 <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
//                   <span className="text-lg mt-0.5">📍</span>

//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-0.5">
//                       Address
//                     </h4>

//                     <p className="leading-relaxed">
//                       Vardaan Electronics Industries Pvt. Ltd.
//                       <br />
//                       A-184, Sector 63, Noida,
//                       <br />
//                       Uttar Pradesh, 201301, India
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#212261]">
//                   <span className="text-lg">📞</span>

//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-0.5">
//                       Phone
//                     </h4>

//                     <a
//                       href="tel:+919971598932"
//                       className="hover:underline hover:text-[#0da89e] transition-colors"
//                     >
//                       +91-9971598932
//                     </a>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
//                   <span className="text-lg">📧</span>

//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-0.5">
//                       Email
//                     </h4>

//                     <a
//                       href="mailto:info@vardaanindustries.in"
//                       className="hover:underline hover:text-[#0da89e] transition-colors"
//                     >
//                       info@vardaanindustries.in
//                     </a>
//                   </div>
//                 </div>

//               </div>
//             </div>

//             {/* Form */}
//            <form
//   onSubmit={validateSubmit(handleFormSubmit)}
//   className="mt-2 p-3 rounded-xl border border-gray-100 shadow-inner"
// >
//   <h3 className="text-base font-bold text-[#212261] mb-4">
//     Send a Quick Message
//   </h3>

//   <div className="space-y-3">

//     {/* Full Name */}
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-1">
//         Full Name <span className="text-red-500">*</span>
//       </label>

//       <input
//         type="text"
//         placeholder="Your Full Name"
//         value={formState.fullname}
//         {...register("fullname", {
//           required: "Full name is required",
//           pattern: {
//             value: /^[A-Za-z\s]+$/,
//             message: "Only letters allowed",
//           },
//           minLength: {
//             value: 3,
//             message: "Minimum 3 characters",
//           },
//         })}
//         onChange={(e) =>
//           setFormState({
//             ...formState,
//             fullname: e.target.value,
//           })
//         }
//         className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//       />

//       {errors.fullname && (
//         <p className="text-red-500 text-sm">{errors.fullname.message}</p>
//       )}
//     </div>

//     {/* Email */}
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-1">
//         Email Address <span className="text-red-500">*</span>
//       </label>

//       <input
//         type="email"
//         placeholder="Your Email Address"
//         value={formState.email}
//         {...register("email", {
//           required: "Email is required",
//           pattern: {
//             value: /^\S+@\S+$/i,
//             message: "Invalid email",
//           },
//         })}
//         onChange={(e) =>
//           setFormState({
//             ...formState,
//             email: e.target.value,
//           })
//         }
//         className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//       />

//       {errors.email && (
//         <p className="text-red-500 text-sm">{errors.email.message}</p>
//       )}
//     </div>

//     {/* Phone */}
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-1">
//         Phone Number <span className="text-red-500">*</span>
//       </label>

//       <input
//         type="tel"
//         placeholder="Your Phone Number"
//         value={formState.phone}
//         {...register("phone", {
//           required: "Phone number is required",
//           pattern: {
//             value: /^[0-9]{10}$/,
//             message: "Enter valid 10 digit number",
//           },
//         })}
//         onChange={(e) =>
//           setFormState({
//             ...formState,
//             phone: e.target.value,
//           })
//         }
//         className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//       />

//       {errors.phone && (
//         <p className="text-red-500 text-sm">{errors.phone.message}</p>
//       )}
//     </div>

//     {/* Subject */}
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-1">
//         Subject <span className="text-red-500">*</span>
//       </label>

//       <input
//         type="text"
//         placeholder="Subject"
//         value={formState.subject}
//         {...register("subject", {
//           required: "Subject is required",
//           minLength: {
//             value: 5,
//             message: "Minimum 5 characters",
//           },
//         })}
//         onChange={(e) =>
//           setFormState({
//             ...formState,
//             subject: e.target.value,
//           })
//         }
//         className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//       />

//       {errors.subject && (
//         <p className="text-red-500 text-sm">{errors.subject.message}</p>
//       )}
//     </div>

//     {/* Message */}
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-1">
//         Message <span className="text-red-500">*</span>
//       </label>

//       <textarea
//         placeholder="Your Message"
//         rows={3}
//         value={formState.message}
//         onChange={(e) =>
//           setFormState({
//             ...formState,
//             message: e.target.value,
//           })
//         }
//         className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black resize-none"
//       />

//       {errors.message && (
//         <p className="text-red-500 text-sm">{errors.message.message}</p>
//       )}
//     </div>

//     <button
//       type="submit"
//       disabled={submitted}
//       className="w-full py-2 bg-[#212261] hover:bg-[#0da89e] text-white text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer disabled:bg-gray-400"
//     >
//       {submitted ? "✓ Sent Successfully" : "Send Inquiry"}
//     </button>

//   </div>
// </form>
//           </div>

//           {/* Map */}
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

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

type FormData = {
  fullname: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export default function ContactUsPage() {
  const [formState, setFormState] = useState({
    fullname: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const {
    register,
    handleSubmit: validateSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const handleFormSubmit = async () => {
    try {
      setSubmitted(true);

      await fetch(
        "https://script.google.com/macros/s/AKfycbxE3MjGW5MKlvD5YicgSaXv_SGofS59tKNromUmUxd3x4BbPVxcBLAdvFCqKVTVP0Cn/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formState),
        }
      );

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
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      
      {/* Hero Section with Background Image */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/resources/contact-bg.jpg"
            alt="Contact Us Background"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1578575437130-527eed3abb74?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a4e]/90 via-[#1a3a6b]/85 to-[#0da89e]/80" />
        </div>

        {/* Hero Content */}
        <div className={`relative z-10 max-w-4xl mx-auto px-6 text-center transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-6 px-6 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm tracking-widest text-white">
            GET IN TOUCH
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tighter mb-6">
            How Can We Help?
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Have questions about our railway electronics solutions? 
            Our team is here to assist you with expert guidance and support.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-[#0da89e] text-sm font-semibold tracking-wider uppercase">
              Reach Out To Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#212261] mt-2 mb-4">
              Let's Start a Conversation
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Whether you have a question about our products, need technical support, 
              or want to discuss a partnership — we're just a message away.
            </p>
            <div className="w-20 h-1 bg-[#0da89e] mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left Side - Contact Info & Form */}
            <div className="col-span-1 lg:col-span-5">
              
              {/* Contact Information Cards with Professional Icons */}
              <div className="space-y-4 mb-8">
                {/* Address Card */}
                <div className="flex items-start gap-4 bg-gray-50 p-5 rounded-2xl border-l-4 border-[#0da89e] hover:shadow-md transition-all group">
                  <div className="w-10 h-10 bg-[#0da89e]/10 rounded-xl flex items-center justify-center group-hover:bg-[#0da89e]/20 transition-colors">
                    <svg className="w-5 h-5 text-[#0da89e]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#212261] mb-1">Visit Us</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Vardaan Electronics Industries Pvt. Ltd.
                      <br />
                      A-184, Sector 63, Noida,
                      <br />
                      Uttar Pradesh, 201301, India
                    </p>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="flex items-start gap-4 bg-gray-50 p-5 rounded-2xl border-l-4 border-[#212261] hover:shadow-md transition-all group">
                  <div className="w-10 h-10 bg-[#212261]/10 rounded-xl flex items-center justify-center group-hover:bg-[#212261]/20 transition-colors">
                    <svg className="w-5 h-5 text-[#212261]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#212261] mb-1">Call Us</h4>
                    <a
                      href="tel:+919971598932"
                      className="text-sm text-gray-600 hover:text-[#0da89e] transition-colors block"
                    >
                      +91-9971598932
                    </a>
                    <p className="text-xs text-gray-400 mt-1">Mon-Fri, 9AM to 6PM</p>
                  </div>
                </div>

                {/* Email Card */}
                <div className="flex items-start gap-4 bg-gray-50 p-5 rounded-2xl border-l-4 border-[#0da89e] hover:shadow-md transition-all group">
                  <div className="w-10 h-10 bg-[#0da89e]/10 rounded-xl flex items-center justify-center group-hover:bg-[#0da89e]/20 transition-colors">
                    <svg className="w-5 h-5 text-[#0da89e]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#212261] mb-1">Email Us</h4>
                    <a
                      href="mailto:info@vardaanindustries.in"
                      className="text-sm text-gray-600 hover:text-[#0da89e] transition-colors"
                    >
                      info@vardaanindustries.in
                    </a>
                    <p className="text-xs text-gray-400 mt-1">Response within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form
                onSubmit={validateSubmit(handleFormSubmit)}
                className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
              >
                <h3 className="text-xl font-bold text-[#212261] mb-5 flex items-center gap-2">
                  <span className="w-1 h-6 bg-[#0da89e] rounded-full"></span>
                  Send a Quick Message
                </h3>

                <div className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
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
                      className="w-full text-sm px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0da89e] focus:border-transparent bg-white text-black transition-all"
                    />
                    {errors.fullname && (
                      <p className="text-red-500 text-xs mt-1">{errors.fullname.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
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
                      className="w-full text-sm px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0da89e] focus:border-transparent bg-white text-black transition-all"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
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
                      className="w-full text-sm px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0da89e] focus:border-transparent bg-white text-black transition-all"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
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
                      className="w-full text-sm px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0da89e] focus:border-transparent bg-white text-black transition-all"
                    />
                    {errors.subject && (
                      <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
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
                      className="w-full text-sm px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0da89e] focus:border-transparent bg-white text-black resize-none transition-all"
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitted}
                    className="w-full py-3.5 bg-gradient-to-r from-[#212261] to-[#0da89e] hover:from-[#0da89e] hover:to-[#212261] text-white text-sm font-bold rounded-xl transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                  >
                    {submitted ? "✓ Sent Successfully" : "Send Inquiry →"}
                  </button>
                </div>
              </form>
            </div>

            {/* Right Side - Map */}
            <div className="col-span-1 lg:col-span-7">
              <div className="sticky top-8">
                <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                  <div className="p-4 border-b border-gray-200">
                    <h3 className="font-bold text-[#212261] flex items-center gap-2">
                      <svg className="w-5 h-5 text-[#0da89e]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>Find Us Here</span>
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">A-184, Sector 63, Noida, Uttar Pradesh</p>
                  </div>
                  <div className="w-full h-[400px] md:h-[550px]">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2829901667606!2d77.37559407550037!3d28.621279475670864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef40a16efab9%3A0x8ff606bb0545b36f!2sVardaan%20Electronics%20Industries%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1752839118506!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={true}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full"
                      title="Vardaan Electronics Location Map"
                    />
                  </div>
                </div>

                {/* Additional Info */}
                <div className="mt-6 bg-gradient-to-r from-[#0f2a4e]/5 to-[#0da89e]/5 rounded-2xl p-5 border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#0da89e]/10 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#0da89e]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Need directions? </p>
                      <a 
                        href="https://maps.google.com/?q=Vardaan+Electronics+Industries+Pvt+Ltd+Noida"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-[#0da89e] hover:underline"
                      >
                        Get Google Maps Directions →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}