// frontend/src/stories/mocks/chapters.js

export const chapter6 = {
  number: 6,
  title: "Algebraic Expressions",
  subtitle: "Variables & Terms",
  sections: [
    {
      id: 1,
      section_type: "text",
      title: "Visualizing Terms",
      paragraphs: [
        { id: 1, text: "An algebraic expression is made up of terms. Think of terms like items in a grocery basket." },
        { id: 2, text: "You can only combine like terms — same variable and same power." }
      ]
    },
    {
      id: 2,
      section_type: "question",
      title: "Combine Like Terms Question",
      questions: [
        {
          id: 1,
          prompt: "Which of the following terms are 'Like Terms'?",
          options: ["3x and 4y", "5x and 5", "2x and 7x", "x and x^2"]
        }
      ]
    }
  ]
};

export const chapter7 = {
  number: 7,
  title: "Simple Linear Equations",
  subtitle: "Balance & Solve",
  sections: [
    {
      id: 1,
      section_type: "interactive",
      title: "The Balance Scale",
      content_html: "Interactive balance scale UI goes here"
    },
    {
      id: 2,
      section_type: "text",
      title: "Solve for x",
      paragraphs: [
        { id: 1, text: "An equation is like a balance scale." }
      ]
    }
  ]
};

export const chapter8 = {
  number: 8,
  title: "Ratio",
  subtitle: "Comparing quantities",
  sections: [
    {
      id: 1,
      section_type: "interactive",
      title: "Potion Mixer",
      content_html: "Sliders for Blue & Red"
    },
    {
      id: 2,
      section_type: "text",
      title: "Examples",
      paragraphs: [
        { id: 1, text: "Rice to water ratio is typically 1:2." }
      ]
    }
  ]
};
