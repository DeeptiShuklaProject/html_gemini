export default function TextSection({ section }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-2">{section.title}</h2>
      {section.paragraphs.map((p) => (
        <p key={p.id} className="text-gray-700 mb-2">
          {p.text}
        </p>
      ))}
    </div>
  );
}
