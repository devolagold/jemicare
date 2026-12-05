"use client";

import { useRef } from "react";
import { Button, Eyebrow } from "@/components/ui";
import { NOMINATION_GUIDELINES } from "@/data/nominate";
import { gsap, useGSAP } from "@/lib/gsap";

export function NominationGuidelines() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".guidelines-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".guidelines-card", {
          y: 30,
          scale: 0.97,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      id="how-to-nominate"
      className="bg-brand-tint py-16 text-black sm:py-20 min-[1100px]:py-[92px]"
    >
      <div className="mx-auto grid w-[min(1200px,calc(100%-32px))] grid-cols-1 items-stretch gap-8 sm:w-[min(1200px,calc(100%-48px))] min-[1100px]:grid-cols-[1.1fr_0.9fr] min-[1100px]:gap-[48px]">
        {/* Left column: How to Nominate checklist */}
        <div className="flex flex-col justify-between rounded-[24px] border border-black/[0.07] bg-white p-6 sm:p-9 min-[1100px]:p-10">
          <div>
            <div className="guidelines-reveal flex flex-wrap items-center gap-3">
              <Eyebrow>How to nominate</Eyebrow>
              <span className="inline-flex items-center rounded-full border border-brand-yellow/50 bg-brand-yellow/15 px-3 py-1 font-label text-[12px] font-semibold leading-[14px] tracking-[0.02em] text-black uppercase">
                Fifth Edition
              </span>
            </div>

            <h2 className="guidelines-reveal mt-5 font-display text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-black sm:text-[36px] sm:leading-[42px] min-[1100px]:text-[40px] min-[1100px]:leading-[46px]">
              Before you submit a nomination.
            </h2>

            <p className="guidelines-reveal mt-3 max-w-[520px] text-[15px] leading-[24px] text-brand-grey sm:text-[16px]">
              Please follow these guidelines carefully so your nomination
              qualifies for review and verification.
            </p>

            <ul className="mt-7 divide-y divide-black/[0.06] border-y border-black/[0.06]">
              {NOMINATION_GUIDELINES.map((item, index) => (
                <li
                  key={item.id}
                  className="guidelines-reveal flex items-start gap-3.5 py-4 first:pt-4 last:pb-4"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-yellow/20 font-display text-[13px] font-bold text-black">
                    {index + 1}
                  </span>
                  <p className="text-[15px] leading-[23px] text-black/85 sm:text-[16px] sm:leading-[24px]">
                    {item.text}
                    {item.handle && (
                      <>
                        {" "}
                        <a
                          href={item.handle.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-black underline decoration-brand-yellow decoration-2 underline-offset-4 transition-opacity hover:opacity-75"
                        >
                          {item.handle.label}
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M7 17 17 7" />
                            <path d="M7 7h10v10" />
                          </svg>
                        </a>
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <p className="guidelines-reveal mt-6 font-display text-[16px] font-semibold tracking-[-0.01em] text-black sm:text-[17px]">
            Nominate now and make a difference!
          </p>
        </div>

        {/* Right column: Support Grant Details */}
        <div className="guidelines-card relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/[0.08] bg-black p-6 text-white sm:p-9 min-[1100px]:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand-yellow/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 px-3.5 py-1.5 font-label text-[12px] font-semibold tracking-[0.04em] text-brand-yellow uppercase">
              Fifth Edition Support
            </span>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 min-[1100px]:grid-cols-1">
              <div className="rounded-[16px] flex flex-col border border-white/[0.08] bg-white/[0.04] p-5">
                <p className="text-[13px] font-medium text-white/60">
                  Standard Support Grant
                </p>
                <p className="text-grad mt-1 font-display text-[36px] font-bold leading-[40px] tracking-[-0.02em] sm:text-[28px] sm:leading-[46px]">
                  &#8358;100,000
                </p>
                <p className="mt-2 text-[14px] leading-[21px] text-brand-grey-light">
                  Eligible support grant for verified widow nominees.
                </p>
              </div>

              <div className="rounded-[16px] border border-brand-yellow/30 bg-brand-yellow/[0.07] p-5">
                <p className="text-[13px] font-medium text-brand-yellow">
                  Special Selection
                </p>
                <p className="mt-1 font-display text-[36px] font-bold leading-[40px] tracking-[-0.02em] text-white sm:text-[28px] sm:leading-[46px]">
                  &#8358;1,000,000{" "}
                </p>
                <p className="mt-2 text-[14px] leading-[21px] text-brand-grey-light">
                  3 widows randomly selected.
                </p>
                {/* <p className="mt-2 text-[14px] leading-[21px] text-brand-grey-light">
                  3 widows randomly selected to receive &#8358;1,000,000 each.
                </p> */}
              </div>
            </div>

            <p className="text-[14px] leading-[22px] text-white/75 sm:text-[15px]">
              Nominees are eligible for{" "}
              <strong className="font-semibold text-white">&#8358;100,000</strong>{" "}
              support, with{" "}
              <strong className="font-semibold text-white">3 widows</strong>{" "}
              randomly selected to receive{" "}
              <strong className="font-semibold text-white">
                &#8358;1,000,000 each
              </strong>
              .
            </p>
          </div>

          <div className="relative z-10 mt-8">
            <Button href="#nomination-form" variant="yellow" className="w-full">
              Proceed to Nomination Form
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 3v10" />
                <path d="m4 9 4 4 4-4" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
