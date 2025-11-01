import { useEffect, useRef, useState } from "react"
function Hooks(){
    // const [counter,Setcounter] = useState(0)
    // const dev = () => Setcounter(counter + 1)
    const inputRef = useRef<HTMLInputElement>(null)
    // useEffect(()=>{
    //     if(counter === 11){
    //         document.body.style.backgroundColor = "red";
    //     }
    //     else{
    //         document.body.style.backgroundColor = 'dark'
    //     }
    // }, [])
    const ref = ()=>{
        if(inputRef.current){
            inputRef.current.focus()
            console.log(inputRef.current?.value)
        }        
    }
    return(
        <> 
            <h1>home</h1>
            {/* <h1>couter {counter} </h1> */}
            <input ref={inputRef} type="text" className="border"/>
            <button onClick={ref}>click to focus</button>
        </>
    )
}
export default Hooks