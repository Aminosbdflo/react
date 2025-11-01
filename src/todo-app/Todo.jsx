import { useRef, useState } from "react";

export default function Todo() {
  const [todos, settodos] = useState([]);
  const inputref = useRef();
  const handleadd = ()=>{
    const text = inputref.current.value;
    settodos([...todos,text]);
    inputref.current.value = "";
  }
    const handledelete = (index)=>{
        const newtodos = [...todos]
        newtodos.splice(index,1)
        settodos(newtodos)
    }
  return (
    <div className="flex flex-col justify-center items-center w-[300px] bg-neutral-600 text-center p-10 border-1 border-amber-50">
      <h1>App todo</h1>
      <div className="app mt-10">
        <input type="text" className="border-1 border-amber-50 p-2" placeholder="enter task" ref={inputref} />
        <button className="mt-10" onClick={handleadd}>Add</button>
        <ul className="mt-2">
          {todos.map((todo, i) => {
            return(
                <div className="flex justify-between items-center mb-3">
                    <li className="" key={i}>{todo}</li>
                    <button className="bg-red-500 p-1" onClick={handledelete}>X</button>
                </div>
            )
          })}
        </ul>
      </div>
    </div>
  );
}
