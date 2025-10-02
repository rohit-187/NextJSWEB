"use client";

import { useState } from "react";

export default function Home() {
    //Store initial value 
    //Input is whats in the text box, setInput is whats in the text box after submitting
  const [input, setInput] = useState("");

  //When form is submitted
  const handleSubmit = (e: React.FormEvent) => {
    //Prevents page reset
    e.preventDefault();
    //Logs the text into the console
    console.log("User input:", input);

    //Shows message after the button has been pressed
    setInput("Thank you for the submission!");
  };

  //return the form 
  //Added css to change the color of the form to match the background
  //Added css to the button for hover effect and different colors, and the size of the button, and to make the transition of colors smoother
  //Added css to the make the elements round
  //Added css to make a border around the submission box
  return (
    <main className="min-h-screen bg-maroon flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className=" bg-white p-4 rounded-lg"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter something..."
          className="w-full border border-gray-300 rounded-lg p-2 text-black"
          required
        />

        <button
          type="submit"
          className="w-full bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition"
        >
          Submit
        </button>
      </form>
    </main>
  );
}

