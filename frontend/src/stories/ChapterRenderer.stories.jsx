// frontend/src/stories/ChapterRenderer.stories.jsx
import React from "react";
import ChapterRenderer from "../components/ChapterRenderer";
import { chapter6, chapter7, chapter8 } from "./chapterMocks";

export default {
  title: "Gemini/ChapterRenderer",
  component: ChapterRenderer,
};

export const Chapter6 = { args: { chapter: chapter6 } };
export const Chapter7 = { args: { chapter: chapter7 } };
export const Chapter8 = { args: { chapter: chapter8 } };
