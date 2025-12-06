export default function Sidebar({ chapter }) {
  if (!chapter) return null;

  const sections = chapter.sections || [];

  return (
    <aside className="w-64 p-4 border-r bg-white">
      <h2 className="text-xl font-bold mb-4">Chapters</h2>

      <h3 className="text-lg font-semibold mb-2">{chapter.title}</h3>

      <ul className="space-y-2">
        {sections.map((sec) => (
          <li key={sec.id} className="text-blue-600 hover:underline cursor-pointer">
            {sec.title}
          </li>
        ))}
      </ul>
    </aside>
  );
}
