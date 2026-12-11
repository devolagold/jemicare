"use client";

import { useRef } from "react";
import { Navbar } from "@/components/layout";
import { Button } from "@/components/ui";
import { gsap, useGSAP } from "@/lib/gsap";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-nav", {
          y: -18,
          opacity: 0,
          duration: 0.7,
        })
          .from(
            ".hero-stagger",
            {
              y: 28,
              opacity: 0,
              duration: 0.8,
              stagger: 0.12,
            },
            0.15,
          )
          .from(
            ".hero-photo-wrap",
            {
              y: 24,
              opacity: 0,
              duration: 0.9,
            },
            0.3,
          );

        gsap.fromTo(
          ".hero-bg-photo",
          { yPercent: -1.5, scale: 1.03 },
          {
            yPercent: 1.5,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-photo-wrap",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: containerRef },
  );

  return (
    <header
      ref={containerRef}
      className="relative overflow-x-clip bg-black text-white"
    >
      <Navbar />

      {/* Top Copy Band */}
      <div className="relative z-[2] mx-auto flex w-[min(1200px,calc(100%-32px))] flex-col items-start gap-5 pt-10 pb-12 sm:w-[min(1200px,calc(100%-48px))] sm:gap-6 sm:pt-24 sm:pb-16 min-[1100px]:pt-[68px] min-[1100px]:pb-[64px]">
        <h1 className="hero-stagger text-grad max-w-[960px] font-display text-[34px] font-bold leading-[38px] tracking-[-0.02em] sm:text-[46px] sm:leading-[50px] min-[1100px]:text-[56px] min-[1100px]:leading-[60px]">
          Empowering lives through education,
          <br className="hidden min-[1100px]:inline" /> technology, and
          opportunity.
        </h1>

        <p className="hero-stagger max-w-[780px] text-[15px] leading-[24px] text-brand-grey-light sm:text-[17px] sm:leading-[26px] min-[1100px]:text-[18px] min-[1100px]:leading-[28px]">
          Across Nigeria, vulnerable communities face barriers to education,
          economic opportunity, and basic support. JemiCare Foundation works
          alongside them, providing the knowledge, skills, and resources to
          build resilient, self-sustaining futures.
        </p>

        <div className="hero-stagger mt-2 flex w-full flex-col gap-3 sm:mt-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <Button
            href="/nominate-a-widow"
            variant="yellow"
            className="w-full sm:w-auto"
          >
            Nominate a Widow{" "}
            <img
              className="h-[12px] w-[14px]"
              src="/assets/arrow-dark.svg"
              alt=""
            />
          </Button>
          <Button
            href="/share-your-testimony"
            variant="white"
            className="w-full sm:w-auto"
          >
            Share your Testimony
          </Button>
        </div>
      </div>

      {/* Bottom Monochrome Portrait */}
      <div className="hero-photo-wrap relative w-full bg-black lg:px-6">
        <div className="relative isolate mx-auto mt-12 aspect-[4/3] w-full max-w-[1440px] overflow-hidden sm:aspect-[1440/866] lg:rounded-4xl">
          <img
            className="hero-bg-photo block h-full w-full object-cover object-[center_20%] will-change-transform"
            src="/assets/hero-photo.png"
            alt="Two women sitting side by side with an arm around each other's shoulder"
          />
          {/* <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-black to-transparent min-[1441px]:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-black to-transparent min-[1441px]:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent"
          /> */}
        </div>
      </div>
    </header>
  );
}
