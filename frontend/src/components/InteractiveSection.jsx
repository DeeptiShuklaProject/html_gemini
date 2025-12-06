export default function InteractiveSection({ section }) {
  const { title, interactive_type, content_html } = section;

  return (
    <div className="p-4 bg-orange-50 rounded-lg mb-6">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>

      {/* 1️⃣ Balance Scale */}
      {interactive_type === "balance-scale" && (
        <div className="p-4 border rounded bg-white">
          <p>⚖️ Balance scale UI goes here</p>
        </div>
      )}

      {/* 2️⃣ Drag & Drop */}
      {interactive_type === "drag-drop" && (
        <div className="p-4 border rounded bg-white">
          <p>🧲 Drag & Drop UI goes here</p>
        </div>
      )}

      {/* 3️⃣ Sliders */}
      {interactive_type === "sliders" && (
        <div className="p-4 border rounded bg-white">
          <p>🎚️ Slider controls go here</p>
        </div>
      )}

      {/* 4️⃣ MCQ Quiz */}
      {interactive_type === "quiz" && (
        <div className="p-4 border rounded bg-white">
          <p>❓ Quiz UI goes here</p>
        </div>
      )}

      {/* 5️⃣ Animated Explanation */}
      {interactive_type === "animation" && (
        <div className="p-4 border rounded bg-white">
          <p>🎞️ Animation goes here</p>
        </div>
      )}

      {/* Fallback for HTML sections */}
      {!interactive_type && content_html && (
        <div dangerouslySetInnerHTML={{ __html: content_html }} />
      )}
    </div>
  );
}
