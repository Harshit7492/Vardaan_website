import Image from "next/image";

export default function PrivacyPolicy() {
  return (
    <main className="w-full bg-white">
      {/* Hero Banner */}
      <section className="relative h-[180px] md:h-[220px] overflow-hidden">
        <Image
          src="/images/privacy-banner.jpg"
          alt="Privacy Policy Banner"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 flex h-full items-center max-w-7xl mx-auto px-6 lg:px-8">
          <h1 className="text-white text-4xl md:text-5xl font-light tracking-wide">
            Privacy Policy
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-[#f5f5f5] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-[#444] text-base md:text-lg leading-8 space-y-8">
            <p>
              Digital India website does not automatically capture any
              specific personal information from you (like name, phone
              number or e-mail address), that allows us to identify you
              individually. If the Digital India website requests you to
              provide personal information, you will be informed for the
              particular purposes for which the information is gathered,
              and adequate security measures will be taken to protect your
              personal information.
            </p>

            <p>
              We do not sell or share any personally identifiable
              information volunteered on the Digital India website to any
              third party (public/private). Any information provided to
              this website will be protected from loss, misuse,
              unauthorized access or disclosure, alteration, or
              destruction.
            </p>

            <p>
              We gather certain information about the User, such as
              Internet protocol (IP) addresses, domain name, browser type,
              operating system, the date and time of the visit and the
              pages visited. We make no attempt to link these addresses
              with the identity of individuals visiting our site unless an
              attempt to damage the site has been detected.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}