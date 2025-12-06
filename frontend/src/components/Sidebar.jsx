import { Link } from "react-router-dom";

export default function Sidebar({ chapter }) {
  return (
    <aside className="w-64 bg-white border-r p-6">
      <h2 className="text-xl font-bold mb-4">Chapters</h2>

      <nav className="space-y-2">

        {chapter.previous && (
          <Link
            to={`/chapter/${chapter.previous}`}
            className="block text-blue-600 hover:underline"
          >
            ◀ Previous Chapter
          </Link>
        )}

        {chapter.next && (
          <Link
            to={`/chapter/${chapter.next}`}
            className="block text-blue-600 hover:underline"
          >
            Next Chapter ▶
          </Link>
        )}

      </nav>
    </aside>
  );
}
