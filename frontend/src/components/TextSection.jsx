export default function TextSection({ section }) {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-2">{section.title}</h3>
      {section.paragraphs.map(p => (
        <p key={p.id} className="text-gray-700 mb-2 leading-relaxed">
          {p.text}
        </p>
      ))}
    </div>
  );
}
