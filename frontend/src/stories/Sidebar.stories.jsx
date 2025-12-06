import Sidebar from "../components/Sidebar";
import { chapter6, chapter7, chapter8 } from "./chapterMocks";

export default {
  title: "Gemini/Sidebar",
  component: Sidebar,
};

export const ForChapter6 = { args: { chapter: chapter6 } };
export const ForChapter7 = { args: { chapter: chapter7 } };
export const ForChapter8 = { args: { chapter: chapter8 } };
