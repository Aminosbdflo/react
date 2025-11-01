import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Test from "./components/Test.jsx";
import Test2 from "./components/Test2.jsx";
import Split from "./components/Splite.jsx";
import Hooks from "./Hooks.js";
import Navbar from "./components/portfolio/Navbar.jsx";
import Hero from "./components/portfolio/Herosection.jsx";
import Skills from "./components/portfolio/skills.jsx";
import Output from "./props/Output.jsx";
import Fetchapi from "./Apifetch/Fetchapi.jsx";
import Todo from "./todo-app/Todo.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <>
      <App />
      <div className="">
        <Navbar />
      </div>
      <div className="flex justify-center mx-auto items-center">
        <Hero />
      </div>
      <div className="flex justify-center items-center">
        <Skills />
      </div>
      {/* <Test /> */}
      {/* <Test2 /> */}
      {/* <Split /> */}
      {/* <Hooks /> */}
      {/* <Navbar /> */}
      {/* <Output /> */}
      {/* <Fetchapi /> */}
      {/* <Todo/> */}
    </>
  </StrictMode>
);
