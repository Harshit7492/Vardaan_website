import Image from "next/image";

export default function TermsAndConditions() {
  return (
    <main className="w-full bg-white">
      {/* Hero Banner */}
      <section className="relative h-[180px] md:h-[250px] overflow-hidden">
        <Image
          src="/images/terms-banner.jpg"
          alt="Terms and Conditions"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex items-center h-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-light">
            Terms & Conditions
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="bg-[#f7f7f7] py-10 md:py-16">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="bg-white p-6 md:p-10 shadow-sm rounded-md">
            <div className="space-y-8 text-gray-700 leading-8 text-sm sm:text-base">

              <p>
                Welcome to the website of{" "}
                <strong>Vardaan Electronics Industries Pvt. Ltd.</strong>.
                By accessing or using this website, you agree to comply with
                and be bound by the following Terms and Conditions. If you do
                not agree with any part of these terms, please refrain from
                using this website.
              </p>

              {/* Section 1 */}
              <div>
                <h2 className="text-xl font-semibold text-[#1a3a6b] mb-3">
                  Acceptance of Terms
                </h2>

                <p>
                  By accessing this website, you acknowledge that you have
                  read, understood, and agreed to these Terms and Conditions,
                  our Privacy Policy, and all applicable laws and regulations.
                </p>
              </div>

              {/* Section 2 */}
              <div>
                <h2 className="text-xl font-semibold text-[#1a3a6b] mb-3">
                  Website Usage
                </h2>

                <p>
                  This website is intended to provide information regarding
                  Vardaan Electronics Industries Pvt. Ltd., its products,
                  services, projects, and business activities.
                </p>

                <p className="mt-4">
                  Users agree not to:
                </p>

                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>Use the website for unlawful purposes.</li>
                  <li>Attempt unauthorized access to systems or networks.</li>
                  <li>Disrupt website functionality or security.</li>
                  <li>Upload malicious software or harmful code.</li>
                  <li>Misrepresent identity or business affiliation.</li>
                </ul>
              </div>

              {/* Section 3 */}
              <div>
                <h2 className="text-xl font-semibold text-[#1a3a6b] mb-3">
                  Intellectual Property Rights
                </h2>

                <p>
                  All content on this website, including text, graphics,
                  logos, images, product information, technical documents,
                  software, and designs, is the property of Vardaan
                  Electronics Industries Pvt. Ltd. unless otherwise stated.
                </p>

                <p className="mt-4">
                  Unauthorized reproduction, distribution, modification, or
                  commercial use of website content is strictly prohibited
                  without prior written permission.
                </p>
              </div>

              {/* Section 4 */}
              <div>
                <h2 className="text-xl font-semibold text-[#1a3a6b] mb-3">
                  Product Information
                </h2>

                <p>
                  We strive to ensure that all product descriptions,
                  specifications, images, and technical information are
                  accurate and up to date.
                </p>

                <p className="mt-4">
                  However, Vardaan Electronics Industries Pvt. Ltd. reserves
                  the right to modify, update, discontinue, or replace any
                  product or service without prior notice.
                </p>
              </div>

              {/* Section 5 */}
              <div>
                <h2 className="text-xl font-semibold text-[#1a3a6b] mb-3">
                  Third-Party Links
                </h2>

                <p>
                  This website may contain links to external websites for
                  informational purposes. We do not control or endorse the
                  content, privacy practices, or policies of third-party
                  websites and accept no responsibility for them.
                </p>
              </div>

              {/* Section 6 */}
              <div>
                <h2 className="text-xl font-semibold text-[#1a3a6b] mb-3">
                  Limitation of Liability
                </h2>

                <p>
                  Vardaan Electronics Industries Pvt. Ltd. shall not be liable
                  for any direct, indirect, incidental, consequential, or
                  special damages arising from the use of, or inability to use,
                  this website or any information contained herein.
                </p>
              </div>

              {/* Section 7 */}
              <div>
                <h2 className="text-xl font-semibold text-[#1a3a6b] mb-3">
                  Disclaimer
                </h2>

                <p>
                  The information provided on this website is for general
                  informational purposes only and is provided on an "as is"
                  basis without warranties of any kind, either express or
                  implied.
                </p>
              </div>

              {/* Section 8 */}
              <div>
                <h2 className="text-xl font-semibold text-[#1a3a6b] mb-3">
                  User Submissions
                </h2>

                <p>
                  Any information submitted through contact forms, career
                  applications, emails, or other communication channels must
                  be accurate and lawful. Users are solely responsible for
                  the information they provide.
                </p>
              </div>

              {/* Section 9 */}
              <div>
                <h2 className="text-xl font-semibold text-[#1a3a6b] mb-3">
                  Changes to Terms
                </h2>

                <p>
                  Vardaan Electronics Industries Pvt. Ltd. reserves the right
                  to update or modify these Terms and Conditions at any time
                  without prior notice. Continued use of the website
                  constitutes acceptance of such changes.
                </p>
              </div>

              {/* Section 10 */}
              <div>
                <h2 className="text-xl font-semibold text-[#1a3a6b] mb-3">
                  Governing Law
                </h2>

                <p>
                  These Terms and Conditions shall be governed by and
                  interpreted in accordance with the laws of India. Any
                  disputes arising from the use of this website shall be
                  subject to the jurisdiction of courts located in Noida,
                  Uttar Pradesh, India.
                </p>
              </div>

              {/* Contact */}
              <div>
                <h2 className="text-xl font-semibold text-[#1a3a6b] mb-3">
                  Contact Information
                </h2>

                <p>
                  <strong>
                    Vardaan Electronics Industries Pvt. Ltd.
                  </strong>
                </p>

                <p>
                  A-184, A Block, Sector 63,
                  <br />
                  Noida, Uttar Pradesh – 201301, India
                </p>

                <p>
                  Email: info@vardaanindustries.in
                  <br />
                  Phone: +91-9971598932
                  <br />
                  Website: www.vardaanindustries.com
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}