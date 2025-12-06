import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Home() {
  const [chapters, setChapters] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/chapters/")
      .then(res => setChapters(res.data));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Chapters</h1>

      <ul className="space-y-2">
        {chapters.map(ch => (
          <li key={ch.id}>
            <Link
              className="text-blue-600 underline"
              to={`/chapter/${ch.number}`}
            >
              Chapter {ch.number} — {ch.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
