"use client"

import Image from "next/image";
import { generateText } from "@/app/actions/AIAvtion";
import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");

  const handleSendprompt = async () => {
    const response = await generateText(prompt);
    setOutput(response);
  };

  return (
    <main className="flex w-screen h-screen flex-col items-center justify-between p-24 py-6">
      {
        output && (
          <div>
          <h1 className="text-2xl mb-4"> AI Response</h1>
          {output}
          </div>
        )
      }
      <div className="input-area fixed bottom-6 px-24 py-2 flex items-center justify-between w-full">
        <input 
        className = "border p-2 rounded-md w-[80%] outline-none" 
        type="text" 
        placeholder="Type your message..." 
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        ></input>
        <button 
        className=" bg-neutral-700 ml-4 p-2 text-white cursor-pointer rounded-md w-[18%]"
        onClick={handleSendprompt}
        >
          Send
        </button>
      </div>
    </main>
  ) 
}
