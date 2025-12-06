// src/components/ChapterRenderer.jsx
import SectionRenderer from "./SectionRenderer";

export default function ChapterRenderer({ chapter }) {
  return (
    <div className="space-y-6">
      <header className="border-b pb-4 mb-6">
        <h1 className="text-4xl font-bold text-gray-800">{chapter.title}</h1>
        <p className="text-gray-500 mt-1 text-lg">{chapter.subtitle}</p>
      </header>

      {chapter.sections.map(sec => (
        <SectionRenderer key={sec.id} section={sec} />
      ))}
    </div>
  );
}
