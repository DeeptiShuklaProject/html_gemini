import axios from "axios";
import { useEffect, useState } from "react";

export default function useChapter(number) {
  const [chapter, setChapter] = useState(null);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/chapters/number/${number}/`)
      .then(res => setChapter(res.data));
  }, [number]);

  return chapter;
}
