"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus, X } from "lucide-react";

const faqs = [
  {
    question: "Why should I choose Infinium Realty?",
    answer:
      "Infinium is a new-age Coimbatore developer known for its customer-centric approach, uncompromised quality from foundation to finishing, transparent engagement with customers and partners, exquisite design with natural light, ventilation and greenery, timely project delivery, and lifestyle-rich homes that offer real value for money.",
  },
  {
    question: "What types of properties does Infinium offer?",
    answer:
      "Infinium specialises in residential living, with a strong focus on villas. Our portfolio includes 2, 3 & 4 BHK apartments and 3 & 4 BHK villas across Coimbatore.",
  },
  {
    question: "Where are Infinium's residential projects located?",
    answer:
      "All our projects are in Coimbatore: Infinium Altitude (2, 3 & 4 BHK apartments, Ganapathy), Infinium Central 16 (4 BHK villas, Ramanathapuram), Infinium Lotus Meadows (2 & 3 BHK apartments and 3 & 4 BHK villas, Saravanampatti), and the upcoming Infinium Harmony (3 BHK apartments and 3 & 4 BHK villas, off Avinashi Road, opposite Reeds World School).",
  },
  {
    question: "What amenities are available in Infinium projects?",
    answer:
      "Our homes combine thoughtful space planning and smart, efficient layouts with carefully planned social spaces, green environments and recreational facilities, creating vibrant communities where you can connect, relax and live a balanced life. Amenities vary by project, so please check the project page or ask our team.",
  },
  {
    question: "Can I visit the project site before booking?",
    answer:
      "Absolutely. Call us on +91-97870-10000 or 0422-3524400, message us on WhatsApp, or fill in the quick contact form, and our team will arrange a site visit. You can also visit our office at Olympus, Trichy Road, Ramanathapuram, Coimbatore - 641 045.",
  },
  {
    question: "How can I know the price and booking process?",
    answer:
      "Pricing and availability differ by project and configuration. Reach out at sales@infiniumrealty.com or +91-97870-10000 and our team will share current prices, availability, payment details and the booking process for the project you are interested in.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-[#292566] text-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[58px]">

        {/* =====================================================
            TOP HEADER
        ====================================================== */}
        <div
          className="
            grid grid-cols-1
            gap-8
            pt-12
            sm:pt-14
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-20
            lg:pt-[48px]
          "
        >
          {/* LEFT — TITLE */}
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-[16px] bg-white/40" />

              <span
                className="
                  text-[11px]
                  font-medium
                  uppercase
                  tracking-[0.16em]
                  text-white/60
                  sm:text-[12px]
                "
              >
                Our Project
              </span>
            </div>

            <h2
              className="
                font-primary
                text-[40px]
                font-normal
                leading-[1.05]
                tracking-[-0.025em]
                text-white
                sm:text-[46px]
                lg:text-[50px]
                xl:text-[54px]
              "
            >
              Frequently Asked Questions
            </h2>
          </div>

          {/* RIGHT — DESCRIPTION */}
          <div
            className="
              max-w-[480px]
              lg:ml-auto
              lg:pt-[2px]
            "
          >
            <p
              className="
                text-[11px]
                font-medium
                uppercase
                leading-[1.8]
                tracking-[0.075em]
                text-white/65
                sm:text-[12px]
                lg:text-[12px]
              "
            >
              Have questions about our homes, projects, locations, or buying
              process? Find the answers to help you make a confident decision.
            </p>
          </div>
        </div>

        {/* =====================================================
            MAIN CONTENT
        ====================================================== */}
        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-20
          "
        >

          {/* ===================================================
              LEFT — CHARACTER
          ==================================================== */}
          <div
            className="
              relative
              flex
              h-[430px]
              items-end
              justify-center
              sm:h-[520px]
              lg:h-[550px]
              lg:justify-center
            "
          >
            <div
              className="
                relative
                h-[430px]
                w-[350px]
                sm:h-[510px]
                sm:w-[410px]
                lg:h-[555px]
                lg:w-[455px]
              "
            >
              <Image
  src="/images/home/faq/mascot.webp"
  alt="Infinium Realty representative"
  fill
  priority
  className="object-contain object-bottom"
  sizes="(max-width: 640px) 350px, (max-width: 1024px) 410px, 455px"
/>
            </div>
          </div>

          {/* ===================================================
              RIGHT — FAQ
          ==================================================== */}
          <div
            className="
              pb-14
              lg:pt-[28px]
              lg:pb-[60px]
            "
          >
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className="
                    border-b
                    border-white/70
                  "
                >
                  {/* QUESTION */}
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="
                      flex
                      w-full
                      items-center
                      justify-between
                      gap-6
                      py-[19px]
                      text-left
                      transition-opacity
                      duration-200
                      hover:opacity-80
                      sm:py-[21px]
                      lg:py-[20px]
                    "
                  >
                    <span
                      className="
                        font-primary
                        text-[17px]
                        font-normal
                        leading-[1.4]
                        tracking-[0.005em]
                        text-white
                        sm:text-[18px]
                        lg:text-[19px]
                      "
                    >
                      {faq.question}
                    </span>

                    <span
                      className="
                        flex
                        h-6
                        w-6
                        shrink-0
                        items-center
                        justify-center
                      "
                    >
                      {isOpen ? (
                        <X
                          size={17}
                          strokeWidth={1.2}
                          className="text-white"
                        />
                      ) : (
                        <Plus
                          size={17}
                          strokeWidth={1.2}
                          className="text-white"
                        />
                      )}
                    </span>
                  </button>

                  {/* ANSWER */}
                  <div
                    className={`
                      grid
                      transition-all
                      duration-300
                      ease-in-out
                      ${
                        isOpen
                          ? "grid-rows-[1fr]"
                          : "grid-rows-[0fr]"
                      }
                    `}
                  >
                    <div className="overflow-hidden">
                      <p
                        className="
                          max-w-[600px]
                          pb-6
                          pr-10
                          text-[13px]
                          leading-[1.8]
                          text-white/65
                          sm:text-[14px]
                        "
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}