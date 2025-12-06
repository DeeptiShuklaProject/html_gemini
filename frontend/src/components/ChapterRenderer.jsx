import SectionRenderer from "./SectionRenderer";

export default function ChapterRenderer({ chapter }) {
  return (
    <div className="p-10 bg-gray-50 min-h-screen text-gray-900">
      <div className="max-w-3xl mx-auto space-y-10">

        <header className="border-b pb-6">
          <h1 className="text-4xl font-bold">{chapter.title}</h1>
          <p className="text-lg text-gray-600 mt-1">{chapter.subtitle}</p>
        </header>

        {chapter.sections.map(section => (
          <div
            key={section.id}
            className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition"
          >
            <SectionRenderer section={section} />
          </div>
        ))}

      </div>
    </div>
  );
}
