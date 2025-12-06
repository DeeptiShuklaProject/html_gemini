import TextSection from "../components/TextSection";
import InteractiveSection from "../components/InteractiveSection";
import QuestionSection from "../components/QuestionSection";

export default function SectionRenderer({ section }) {
  switch (section.section_type) {
    case "text":
      return <TextSection section={section} />;

    case "interactive":
      return <InteractiveSection section={section} />;

    case "question":
      return <QuestionSection section={section} />;

    case "html":
      return <div dangerouslySetInnerHTML={{ __html: section.content_html }} />;

    default:
      return <div>Unknown section type</div>;
  }
}
