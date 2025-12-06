export default function InteractiveSection({ section }) {
  return (
    <div className="bg-orange-50 p-4 rounded">
      <h3 className="text-xl font-bold mb-3">{section.title}</h3>
      <div dangerouslySetInnerHTML={{ __html: section.content_html }} />
    </div>
  );
}
