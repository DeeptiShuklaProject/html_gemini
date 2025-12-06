import ChapterRenderer from "../components/ChapterRenderer";
import chapter6 from "../mocks/chapter6.json";
import chapter7 from "../mocks/chapter7.json";
import chapter8 from "../mocks/chapter8.json";

export default {
  title: "Gemini/ChapterRenderer",
  component: ChapterRenderer,
};

export const Chapter6 = {
  args: { chapter: chapter6 }
};

export const Chapter7 = {
  args: { chapter: chapter7 }
};

export const Chapter8 = {
  args: { chapter: chapter8 }
};
