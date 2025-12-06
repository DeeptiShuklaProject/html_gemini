export default function QuestionBlock({ q }) {
  return (
    <div className="bg-white p-3 rounded border mb-3">
      <p className="font-semibold">{q.prompt}</p>

      {q.options.map((opt, i) => (
        <button
          key={i}
          className="block w-full text-left p-2 border rounded mt-2 hover:bg-gray-100"
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
