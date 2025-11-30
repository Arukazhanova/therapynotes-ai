import { useState } from "react";

export default function DiaryInput({ onAnalyze }: { onAnalyze: (text: string) => void }) {
  const [text, setText] = useState("");

  return (
    <div className="diary">
      <textarea
        placeholder="Напиши, как ты себя чувствуешь…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={() => onAnalyze(text)}>
        Проанализировать
      </button>
    </div>
  );
}
