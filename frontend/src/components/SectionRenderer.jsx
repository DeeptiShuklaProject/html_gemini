export default function SectionRenderer({ section }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-3">{section.title}</h2>

      {/* TEXT SECTION */}
      {section.section_type === "text" &&
        section.paragraphs.map(p => (
          <p key={p.id} className="text-gray-700 leading-relaxed mb-3">
            {p.text}
          </p>
        ))
      }

      {/* QUESTION SECTION */}
      {section.section_type === "question" && (
        <div>
          <p className="font-medium text-gray-800 mb-2">
            {section.questions[0].prompt}
          </p>
          <ul className="list-disc ml-6 text-gray-700">
            {section.questions[0].options.map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
        </div>
      )}

      {/* INTERACTIVE, SLIDERS, DRAGDROP, ANIMATION */}
      {["interactive","balance_scale","sliders","dragdrop","animation"].includes(section.section_type) && (
        <div
          className="mt-4 p-4 bg-gray-100 border rounded-lg text-gray-700"
          dangerouslySetInnerHTML={{ __html: section.content_html }}
        />
      )}

      {/* QUIZ */}
      {section.section_type === "quiz" && (
        <div className="mt-4">
          <p className="font-medium">{section.questions[0].prompt}</p>
          <ul className="list-disc ml-6">
            {section.questions[0].options.map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
