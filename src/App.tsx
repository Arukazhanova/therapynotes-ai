import { useState } from "react";
import DiaryInput from "./components/DiaryInput";
import AnalysisResult from "./components/AnalysisResult";

function App() {
  const [analysis, setAnalysis] = useState("");

  async function analyzeText(text: string) {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_OPENAI_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "Ты анализируешь дневниковые записи." },
          { role: "user", content: text },
        ],
      }),
    });

    const data = await response.json();
    const result = data.choices[0].message.content;
    setAnalysis(result);
  }

  return (
    <div>
      <h1>TherapyNotes AI</h1>
      <DiaryInput onAnalyze={analyzeText} />
      <AnalysisResult result={analysis} />
    </div>
  );
}

export default App;
