// frontend/src/stories/SectionRenderer.stories.jsx
import React from "react";
import SectionRenderer from "../components/SectionRenderer";
import { chapter6, chapter7, chapter8 } from "./chapterMocks";

export default {
  title: "Gemini/SectionRenderer",
  component: SectionRenderer,
};

export const Text = { args: { section: chapter6.sections[0] } };
export const Question = { args: { section: chapter6.sections[1] } };
export const InteractiveFrom7 = { args: { section: chapter7.sections[0] } };
export const InteractiveFrom8 = { args: { section: chapter8.sections[0] } };

// add extra stories for new types in chapter8
export const BalanceScale = { args: { section: chapter8.sections.find(s => s.section_type === "balance_scale") } };
export const DragDrop = { args: { section: chapter8.sections.find(s => s.section_type === "dragdrop") } };
export const Sliders = { args: { section: chapter8.sections.find(s => s.section_type === "sliders") } };
export const Quiz = { args: { section: chapter8.sections.find(s => s.section_type === "quiz") } };
export const Animation = { args: { section: chapter8.sections.find(s => s.section_type === "animation") } };
