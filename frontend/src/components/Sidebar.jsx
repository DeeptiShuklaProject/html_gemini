export default function Sidebar({ chapter }) {
  return (
    <aside className="w-64 bg-white shadow-md p-6 border-r">
      <h2 className="text-xl font-bold mb-4">Chapters</h2>

      <ul className="space-y-2">
        <li className="font-semibold text-gray-700">{chapter.title}</li>

        {chapter.sections.map(sec => (
          <li key={sec.id} className="text-gray-600 ml-3">
            • {sec.title}
          </li>
        ))}
      </ul>
    </aside>
  );
}
