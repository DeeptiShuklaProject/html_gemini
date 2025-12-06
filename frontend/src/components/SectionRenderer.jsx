import TextSection from "./TextSection";
import QuestionSection from "./QuestionSection";
import InteractiveSection from "./InteractiveSection";

export default function SectionRenderer({ section }) {
  switch (section.section_type) {
    case "text":
      return <TextSection section={section} />;

    case "question":
      return <QuestionSection section={section} />;

    case "interactive":
      return <InteractiveSection section={section} />;

    default:
      return null;
  }
}
