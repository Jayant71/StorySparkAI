import { useState } from "react";

export default function TextBox() {
  const [text, setText] = useState("");
  return (
    <div className="w-4xl h-60 max-h-80 bg-white rounded-2xl shadow-md flex flex-col">
      <textarea
        className="flex-1 w-full p-2 border-4 border-[#fcd1ab] rounded-2xl focus-visible:outline-none resize-none macondo-regular text-xl justify-center"
        placeholder="In a world where magic is fading, a young librarian discovers a hidden manuscript that could change everything..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        draggable={false}
      />
    </div>
  );
}
