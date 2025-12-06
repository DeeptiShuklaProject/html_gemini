export default function QuestionSection({ section }) {
  const q = section.questions[0];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">{section.title}</h3>

      <p className="text-gray-800 mb-3">{q.prompt}</p>

      <ul className="space-y-2">
        {q.options.map((opt, i) => (
          <li
            key={i}
            className="border rounded px-3 py-2 hover:bg-blue-100 cursor-pointer"
          >
            {opt}
          </li>
        ))}
      </ul>
    </div>
  );
}
