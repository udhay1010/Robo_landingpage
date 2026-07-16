"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Overview() {
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!textRef.current) return;
    
    // Split text into words for animation (simple split for demo)
    const words = textRef.current.innerText.split(" ");
    textRef.current.innerHTML = "";
    
    words.forEach((word) => {
      const span = document.createElement("span");
      span.innerText = word + " ";
      span.style.opacity = "0.2";
      span.style.transition = "opacity 0.1s";
      textRef.current?.appendChild(span);
    });

    const spans = textRef.current.querySelectorAll("span");

    gsap.to(spans, {
      opacity: 1,
      stagger: 0.1,
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 80%",
        end: "bottom 40%",
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section className="w-full min-h-[70vh] flex items-center justify-center bg-space-black py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-5xl">
        <h2 
          ref={textRef}
          className="text-4xl md:text-5xl lg:text-7xl font-light leading-tight tracking-tight text-white"
        >
          We are pioneering a future where advanced artificial intelligence meets biomechanical engineering. Our mission is twofold: to create humanoid robots that assist, and to develop rehabilitation devices that restore human capability.
        </h2>
      </div>
    </section>
  );
}
