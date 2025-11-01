import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

function Skills() {


  useGSAP(() => {
    const splitTitle = new SplitText(titleRef.current, { 
      type: "chars",
      charsClass: "char"
    });
    
    
  }, []);


  return (
    <>

    </>
  );
}

export default Skills;