import SectionRenderer from "./SectionRenderer";

export default function ChapterRenderer({ chapter }) {
  return (
    <div>
      {chapter.sections.map((section) => (
        <div key={section.id} className="mb-10">
          <SectionRenderer section={section} />
        </div>
      ))}
    </div>
  );
}
