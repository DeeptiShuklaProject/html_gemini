import QuestionBlock from "./QuestionBlock";

export default function QuestionSection({ section }) {
  return (
    <div className="bg-blue-50 p-4 rounded">
      <h3 className="text-xl font-bold mb-3">{section.title}</h3>

      {section.questions.map((q) => (
        <QuestionBlock key={q.id} q={q} />
      ))}
    </div>
  );
}
