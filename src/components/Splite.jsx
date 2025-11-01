import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { CustomBounce } from "gsap/CustomBounce";
import { CustomWiggle } from "gsap/CustomWiggle";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(ScrollTrigger, CustomEase, CustomBounce, CustomWiggle, SplitText);

function Split() {
  useGSAP(() => {
    document.fonts.ready.then(()=>{
        let splite = new SplitText(".text", {
        type: "chars, words, lines",
    //  charsClass: "char++"
        onSplit : (self)=>{
            gsap.from(self.words,{
                y:100,
                autoAlpha:0,
                stagger:0.05,
            })
        }
    });
    })
    let splite = new SplitText(".text", {
      type: "chars, words, lines",
    //   charsClass: "char++"
    });

    // gsap.from(splite.chars, {
    //   yPercent:"random[-100,100]",
    //   rotation:"random[-30,30]",
    //   autoAlpha:0,
    //   color:"green",
    //   stagger: {
    //     amount:0.5,
    //     repeat:-1,      
    //     yoyo:true,
    //     from:"random"
    //   }
    // });
  });

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <p className="text text-4xl font-mono p-4">
        my name is amine and
       I am a developper web full stack  
      </p>
    </div>
  );
}

export default Split;
