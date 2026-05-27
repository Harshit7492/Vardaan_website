// "use client";

// import React, { useState } from "react";

// export default function ContactUsPage() {
//   const [formState, setFormState] = useState({
//     fullname: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();

//   try {
//     setSubmitted(true);

//      await fetch(
//       "https://script.google.com/macros/s/AKfycbxE3MjGW5MKlvD5YicgSaXv_SGofS59tKNromUmUxd3x4BbPVxcBLAdvFCqKVTVP0Cn/exec",
//       {
//         method: "POST",
//         mode: "no-cors", // Required for Apps Script
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formState),
//       }
//     );

//     // const result = await response.json();

//     // console.log("Success:", result);

//     // Reset Form
//     setFormState({
//       fullname: "",
//       email: "",
//       phone: "",
//       subject: "",
//       message: "",
//     });

//     setTimeout(() => {
//       setSubmitted(false);
//     }, 3000);

//   } catch (error) {
//     console.error("Error submitting form:", error);
//     setSubmitted(false);
//     alert("Something went wrong!");
//   }
// };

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

               
//               </div>
//             </div>

//             {/* Quick Contact Form */}
//            <form onSubmit={handleSubmit} className="mt-10 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-inner">
//   <h3 className="text-base font-bold text-[#212261] mb-4">
//     Send a Quick Message
//   </h3>

//   <div className="space-y-3">
    
//     <input
//       type="text"
//       placeholder="Your Full Name"
//       value={formState.fullname}
//       onChange={(e) =>
//         setFormState({ ...formState, fullname: e.target.value })
//       }
//       required
//       minLength={3}
//       maxLength={50}
//       pattern="^[A-Za-z\s]+$"
//       title="Name should contain only letters"
//       className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//     />

//     <input
//       type="email"
//       placeholder="Your Email Address"
//       value={formState.email}
//       onChange={(e) =>
//         setFormState({ ...formState, email: e.target.value })
//       }
//       required
//       title="Please enter a valid email address"
//       className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//     />

//     <input
//       type="tel"
//       placeholder="Your Phone Number"
//       value={formState.phone}
//       onChange={(e) =>
//         setFormState({ ...formState, phone: e.target.value })
//       }
//       required
//       pattern="[0-9]{10}"
//       maxLength={10}
//       title="Phone number must be 10 digits"
//       className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//     />

//     <input
//       type="text"
//       placeholder="Subject"
//       value={formState.subject}
//       onChange={(e) =>
//         setFormState({ ...formState, subject: e.target.value })
//       }
//       required
//       minLength={5}
//       maxLength={100}
//       title="Subject must be between 5 to 100 characters"
//       className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black"
//     />

//     <textarea
//       placeholder="Your Message"
//       rows={3}
//       value={formState.message}
//       onChange={(e) =>
//         setFormState({ ...formState, message: e.target.value })
//       }
//       required
//       minLength={10}
//       maxLength={500}
//       title="Message must be between 10 to 500 characters"
//       className="w-full text-xs sm:text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0da89e] bg-white text-black resize-none"
//     />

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

import React, { useState } from "react";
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
    <div className="min-h-screen bg-gradient-to-br from-[#0da89e] to-[#212261] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans">
      <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl p-6 sm:p-10 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

          {/* Left Side */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-between">

            <div>
              <h2 className="text-3xl font-extrabold text-[#212261] tracking-tight mb-2 border-l-4 border-[#0da89e] pl-3 uppercase">
                Contact Us
              </h2>

              <p className="text-sm text-gray-500 mb-8">
                Get in touch with our team for questions or inquiries.
              </p>

              <div className="space-y-6 text-sm text-gray-700">

                <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
                  <span className="text-lg mt-0.5">📍</span>

                  <div>
                    <h4 className="font-bold text-gray-900 mb-0.5">
                      Address
                    </h4>

                    <p className="leading-relaxed">
                      Vardaan Electronics Industries Pvt. Ltd.
                      <br />
                      A-184, Sector 63, Noida,
                      <br />
                      Uttar Pradesh, 201301, India
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#212261]">
                  <span className="text-lg">📞</span>

                  <div>
                    <h4 className="font-bold text-gray-900 mb-0.5">
                      Phone
                    </h4>

                    <a
                      href="tel:+919971598932"
                      className="hover:underline hover:text-[#0da89e] transition-colors"
                    >
                      +91-9971598932
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-l-2 border-[#0da89e]">
                  <span className="text-lg">📧</span>

                  <div>
                    <h4 className="font-bold text-gray-900 mb-0.5">
                      Email
                    </h4>

                    <a
                      href="mailto:info@vardaanindustries.in"
                      className="hover:underline hover:text-[#0da89e] transition-colors"
                    >
                      info@vardaanindustries.in
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Form */}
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
                  <textarea
                    placeholder="Your Message"
                    rows={3}
                    value={formState.message}
                    // {...register("message", {
                    //   // required: "Message is required",
                    //   minLength: {
                    //     value: 10,
                    //     message: "Minimum 10 characters",
                    //   },
                    // })}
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
                  {submitted
                    ? "✓ Sent Successfully"
                    : "Send Inquiry"}
                </button>

              </div>
            </form>
          </div>

          {/* Map */}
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