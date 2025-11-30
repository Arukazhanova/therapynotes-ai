export default function AnalysisResult({ result }: { result: string }) {
  if (!result) return null;

  return (
    <div className="analysis">
      <h2>Результат анализа</h2>
      <pre>{result}</pre>
    </div>
  );
}
