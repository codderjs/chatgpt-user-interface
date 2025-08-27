import { useState } from "react";
import ReactMarkDownSection from "./react-markdown/markdown";

export default function App() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);


  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;


  const handleAsk = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setResponse("Thinking...");

    try {
      const res = await fetch(`${BACKEND_URL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });


      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");

      let fullText = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;
        setResponse((prev) => prev + chunk); // update live
      }

    } catch (error) {
      console.error(error);
      setResponse("Could not get a response.");
    }

    setQuestion("");
    setLoading(false);

    // Reset textarea height after submit
    const textarea = document.getElementById("questionBox");
    if (textarea) {
      textarea.style.height = "auto";
    }
  };

  return (
    <div className="min-h-screen bg-[#141721] flex items-center justify-center p-4 sm:p-6">
      <div className="bg-[#0f1322] w-full max-w-4xl shadow-lg rounded-lg p-4 sm:p-6 space-y-8">

        {/* Ask a Coding Question */}
        <section className="bg-[#090d11] p-4 sm:p-6 space-y-4 w-full rounded-xl shadow-lg shadow-black/20">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 sm:w-7 sm:h-7 bg-cyan-400 rounded-full flex items-center justify-center">
              <span className="text-black font-bold font-mono">?</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Ask a Coding Question
            </h2>
          </div>

          <h3 className="text-base sm:text-lg font-bold font-mono text-white">
            {'>_Ask a Coding Question'}
          </h3>

          <textarea
            id="questionBox"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Type your coding question here..."
            className="w-full border border-gray-900 rounded-lg p-2 sm:p-3 bg-transparent text-white placeholder-gray-400 resize-none min-h-[60px] max-h-[300px] outline-none overflow-hidden"
            onInput={(e) => {
              e.target.style.height = "auto";
              e.target.style.height = e.target.scrollHeight + "px";
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleAsk();
              }
            }}
          />

          <button
            onClick={handleAsk}
            disabled={loading}
            className={`w-full ${loading ? "bg-gray-500" : "bg-blue-600 hover:bg-blue-700"} text-white px-4 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base`}
          >
            {loading ? "Asking..." : "Ask Coding Instructor"}
          </button>
        </section>

        {/* Instructor's Response */}

        <ReactMarkDownSection response={response} />


      </div>
    </div>
  );
}
