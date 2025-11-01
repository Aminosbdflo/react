import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { CustomBounce } from "gsap/CustomBounce";
import { CustomWiggle } from "gsap/CustomWiggle";

gsap.registerPlugin(ScrollTrigger, CustomEase, CustomBounce, CustomWiggle);
function Test2() {
  useGSAP(() => {
    gsap.from(".page1 .box1", {
      opacity: 0,
      x: 600,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".page1 .box1",
        scroller: "body",
        start: "top 70%",
        markers: true,
        toggleActions: "play reverse play reverse",
      },
    });

    gsap.from(".page2 h1, .page2 h3", {
      opacity: 0,
      y: 300,
      delay: 0.1,
      filter:'blur(10px) ',
      duration: 1,
      stagger: {
        grid:[3,13],
        from:"start",
        ease:"power3.in",
        axis:"y",
        amount:0.5,
      },
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".page2",
        scroller: "body",
        start: "top 70%",
        markers: true,
        toggleActions: "play reverse play reverse",
      },
    });
    gsap.from(".page3 .box3", {
      opacity: 0,
      x: -200,

      delay: 0.3,
      duration: 1,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".page3",
        scroller: "body",
        start: "top 70%",
        markers: true,
        toggleActions: "play reverse palay reverse",
      },
    });
  });

  return (
    <>
      <div className="page1 w-full h-screen bg-blue-400 flex justify-center items-center">
        <div className="box1 w-52 h-40 rounded-2xl bg-red-600"></div>
      </div>

      <div className="page2 w-full h-screen bg-blue-600 flex justify-center items-center">
        <div className="text-center">
          <h1 className="text-white text-4xl font-bold">hello world</h1>
          <h3 className="text-white text-xl mt-4">
            Lorem ipsum dolor sit amet consectetur.
          </h3>
        </div>
      </div>

      <div className="page3 w-full h-screen bg-blue-800 flex justify-center items-center">
        <div className="box3 w-52 h-40 rounded-2xl bg-red-600"></div>
      </div>
    </>
  );
}

export default Test2;
