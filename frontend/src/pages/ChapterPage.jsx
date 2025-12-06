import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import ChapterRenderer from "../components/ChapterRenderer";

export default function ChapterPage() {
  const { number } = useParams();
  const [chapter, setChapter] = useState(null);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/chapters/number/${number}/`)
      .then(res => setChapter(res.data))
      .catch(err => console.error(err));
  }, [number]);

  if (!chapter) return <p className="p-4">Loading...</p>;

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* LEFT SIDEBAR */}
      <Sidebar chapter={chapter} />

      {/* RIGHT CONTENT */}
      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-2">{chapter.title}</h1>
        <p className="text-gray-600 mb-6">{chapter.subtitle}</p>

        <ChapterRenderer chapter={chapter} />
      </div>
    </div>
  );
}
