import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { CustomBounce } from "gsap/CustomBounce";
import { CustomWiggle } from "gsap/CustomWiggle";
import { SplitText } from "gsap/SplitText";
import me from "./images/me.jpg";
gsap.registerPlugin(
  ScrollTrigger,
  CustomEase,
  CustomBounce,
  CustomWiggle,
  SplitText
);
function Hero() {
  useGSAP(() => {
    let splite = new SplitText(".sec1 h1", {
      type: "chars, words, lines",
      charsClass: "char++",
    });

    gsap.from(splite.chars, {
      yPercent: "random[-100,100]",
      rotation: "random[-30,30]",
      autoAlpha: 0,
      color: "#fffff",
      stagger: {
        amount: 0.5,
        repeat: -1,
        yoyo: true,
        from: "random",
      },
    });
    let splite2 = new SplitText(".sec1 p,h1,.bnj");
    gsap.from(splite2.words, {
      x: -100,
      duration: 0.4,
      opacity: 0,
      autoAlpha:0,
      scrub:true,
      ease: "power3.inout",
      scrollTrigger: {
        trigger: ".sec1",
        scroller: "body",
        toggleActions: "play reverse play reverse",
      },
      stagger: {
        amount: 0.5,
        yoyo: true,
        from: "random",
      },
    });
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".sec1",
        start: "top center",
        end: "bottom center",
        scrub: 1,
      },
    });
    tl.from(".sec1 .meimg .img1", {
      x: 100,
      scale: 0.8,
      rotation: 10,
      opacity: 0,
      duration: 0.8,
    });
  });
  return (
    <>
      <section className="bg-transparent w-[95%] mx-auto absolute top-48 flex justify-between items-center sec1">
        <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
          <div className="place-self-start lg:col-span-5 ">
            <h5 className="bnj">
              Bonjour! je m'appelle Mohamed Amine Boudfel
            </h5>
            <h1 className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl dark:text-white">
              Développeur Full Stack & Créateur d’Applications Web
            </h1>
            <p className="max-w-2xl mb-6 font-light text-gray-100 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-100">
              Passionné par la création d'expériences web modernes et
              performantes, je conçois des interfaces intuitives et des
              solutions efficaces adaptées aux besoins des utilisateurs.
            </p>
            <div className="">
              <a
                style={{ color: "#000", backgroundColor: "#fff" }}
                href="/"
                download
                className="inline-block hover:bg-blue-500 font-bold py-2 px-4 rounded transition duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="hidden meimg lg:mt-0 lg:col-span-7 lg:flex justify-end items-center">
            <img
              src={me}
              alt="mockup"
              className="w-80 h-80 img1 object-cover rounded-full border-2 border-blue-500 shadow-lg"
            />
          </div>
        </div>
      </section>
    </>
  );
}
export default Hero;
