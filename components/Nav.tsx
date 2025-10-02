"use client";
import { useState } from "react";

export default function Navbar() {

    //Initializes the state with the homepage
  const [active, setActive] = useState("home");

  return (
    <div>

        {/*CSS that sets the background to white, adds padding and centering, and font for the buttons */}
      <nav className="bg-white">
        <div className="mx-auto px-6 py-4">
          <div className="space-x-8 text-gray-700 font-medium">
            {/*Buttons for the navigation bar, updates the webpage using setActive*/}
            <button onClick={() => setActive("home")}>About me</button>
            <button onClick={() => setActive("form")}>Form</button>
            <button onClick={() => setActive("clicker")}>Clicker</button>
          </div>
        </div>
      </nav>
        {/*Renders the component after button is clicked () */}
      <main className="p-8">
        {active === "home" && <Home />}
        {active === "form" && <Form />}
        {active === "clicker" && <Clicker />}

      </main>
    </div>
  );
}


//Functions for each button that display different texts
function Home() {
  return <h1 className="text-3xl font-bold">My Name is Rohit, I am new to Next.js and hope to build a great webpage soon!</h1>;
}

function Form() {
  return <h1 className="text-3xl font-bold">Type your name in the form below and submit!</h1>;
}


function Clicker() {
  return <h1 className="text-3xl font-bold">Hit the increment and decrement button below to change the counter!</h1>;
}



