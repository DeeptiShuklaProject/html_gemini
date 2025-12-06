import TextSection from "./TextSection";
import QuestionSection from "./QuestionSection";
import InteractiveSection from "./InteractiveSection";

export default function SectionRenderer({ section }) {
  const card = "bg-white shadow rounded-lg p-6 mb-6 border";

  switch (section.section_type) {
    case "text":
      return (
        <div className={card}>
          <TextSection section={section} />
        </div>
      );

    case "question":
      return (
        <div className={card + " bg-blue-50"}>
          <QuestionSection section={section} />
        </div>
      );

    case "interactive":
      return (
        <div className={card + " bg-orange-50"}>
          <InteractiveSection section={section} />
        </div>
      );

    case "balance_scale":
      return (
        <div className={card + " bg-yellow-50"}>
          <h3 className="text-xl font-semibold mb-2">{section.title}</h3>
          <div dangerouslySetInnerHTML={{ __html: section.content_html }} />
        </div>
      );

    case "dragdrop":
      return (
        <div className={card + " bg-green-50"}>
          <h3 className="text-xl font-semibold mb-2">{section.title}</h3>
          <div dangerouslySetInnerHTML={{ __html: section.content_html }} />
        </div>
      );

    case "sliders":
      return (
        <div className={card + " bg-purple-50"}>
          <h3 className="text-xl font-semibold mb-2">{section.title}</h3>
          <div dangerouslySetInnerHTML={{ __html: section.content_html }} />
        </div>
      );

    case "quiz":
      return (
        <div className={card + " bg-pink-50"}>
          <h3 className="text-xl font-semibold mb-2">{section.title}</h3>
          <div>
            <p className="font-medium">{section.questions[0].prompt}</p>
            <ul className="list-disc ml-6 mt-2">
              {section.questions[0].options.map((o, i) => (
                <li key={i}>{o}</li>
              ))}
            </ul>
          </div>
        </div>
      );

    case "animation":
      return (
        <div className={card + " bg-indigo-50"}>
          <h3 className="text-xl font-semibold mb-2">{section.title}</h3>
          <div dangerouslySetInnerHTML={{ __html: section.content_html }} />
        </div>
      );

    default:
      return null;
  }
}
