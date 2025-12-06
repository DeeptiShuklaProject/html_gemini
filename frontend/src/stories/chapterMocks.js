// frontend/src/stories/chapterMocks.js

// -------------------------------
// CHAPTER 6
// -------------------------------
export const chapter6 = {
  number: 6,
  title: "Algebraic Expressions",
  subtitle: "Variables & Terms",
  sections: [
    {
      id: 7,
      title: "Visualizing Terms",
      section_type: "text",
      paragraphs: [
        { id: 5, text: "An algebraic expression is made up of terms." },
        { id: 6, text: "Think of terms like items in a grocery basket." },
        { id: 61, text: "You can only combine like terms — same variable and same power." }
      ],
      questions: []
    },
    {
      id: 8,
      title: "Combine Like Terms Question",
      section_type: "question",
      paragraphs: [],
      questions: [
        {
          id: 1,
          prompt: "Which of the following terms are 'Like Terms'?",
          options: ["3x and 4y", "5x and 5", "2x and 7x", "x and x^2"],
          correct_index: 2,
          explanation: "Like terms have same variable and same power."
        }
      ]
    }
  ]
};

// -------------------------------
// CHAPTER 7
// -------------------------------
export const chapter7 = {
  number: 7,
  title: "Simple Linear Equations",
  subtitle: "Balance & Solve",
  sections: [
    {
      id: 9,
      title: "The Balance Scale",
      section_type: "interactive",
      content_html: "<p>Interactive balance scale UI goes here</p>",
      paragraphs: [],
      questions: []
    },
    {
      id: 10,
      title: "Solve for x",
      section_type: "text",
      paragraphs: [
        { id: 11, text: "An equation is like a balance scale." }
      ],
      questions: [
        {
          id: 2,
          prompt: "If x + 5 = 15, what is x?",
          options: ["5", "10", "15"],
          correct_index: 1,
          explanation: "x = 10"
        }
      ]
    }
  ]
};

// -------------------------------
// CHAPTER 8  (Includes new interactive types)
// -------------------------------
export const chapter8 = {
  number: 8,
  title: "Ratio",
  subtitle: "Comparing quantities",
  sections: [
    {
      id: 12,
      title: "Potion Mixer",
      section_type: "interactive",
      content_html: "<p>Sliders for Blue & Red</p>",
      paragraphs: [], questions: []
    },
    {
      id: 13,
      title: "Examples",
      section_type: "text",
      paragraphs: [{ id: 14, text: "Rice to water ratio is typically 1:2." }],
      questions: []
    },

    // Added interactive examples for chapter 8
    {
      id: 15,
      title: "Balance Scale",
      section_type: "balance_scale",
      content_html: "<p>Balance scale interactive component</p>",
      paragraphs: [], questions: []
    },
    {
      id: 16,
      title: "Drag & Drop",
      section_type: "dragdrop",
      content_html: "<p>Drag & drop UI here</p>",
      paragraphs: [], questions: []
    },
    {
      id: 17,
      title: "Sliding Bars",
      section_type: "sliders",
      content_html: "<p>Slider component here</p>",
      paragraphs: [], questions: []
    },
    {
      id: 18,
      title: "Quiz",
      section_type: "quiz",
      paragraphs: [], questions: [
        { id: 100, prompt: "2 + 2 = ?", options: ["2", "3", "4"], correct_index: 2 }
      ]
    },
    {
      id: 19,
      title: "Animated Explanation",
      section_type: "animation",
      content_html: "<p>Animation demo</p>",
      paragraphs: [], questions: []
    }
  ]
};
