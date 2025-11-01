import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { CustomBounce } from "gsap/CustomBounce";
import { CustomWiggle } from "gsap/CustomWiggle";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, CustomEase, CustomBounce, CustomWiggle,SplitText);

function Test() {
  useGSAP(() => {
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".sec2",
        start: "0% 50%",
        end: "40% 60%",
        markers: true,
        scrub: 1,
      },
    });

    tl.from(".sec2 h1", {
      x: -500,
      duration: 2.5,
      ease: "power3.out",
    });
  });

  return (
    <>
      <section className="sec1 w-full h-screen flex justify-center items-center bg-white">
        <h1 className="text-black font-mono">hello welcome to morocco</h1>
      </section>
      <section className="sec2 w-full h-screen flex justify-center items-center bg-black">
        <h1 className="text-white font-mono">i am a full stack dev</h1>
      </section>
      <section className="sec3 w-full h-screen bg-purple-600 flex justify-center items-center">
        <h1 className="text-zinc-950 font-mono">i love you momy</h1>
      </section>
    </>
  );
}

export default Test;
