import SectionRenderer from "../components/SectionRenderer";
import chapter6 from "../mocks/chapter6.json";
import chapter7 from "../mocks/chapter7.json";
import chapter8 from "../mocks/chapter8.json";

export default {
  title: "Gemini/SectionRenderer",
  component: SectionRenderer,
};

export const TextSection = {
  args: {
    section: chapter6.sections[0]
  }
};

export const QuestionSection = {
  args: {
    section: chapter6.sections[1]
  }
};

export const InteractiveSection_7 = {
  args: {
    section: chapter7.sections[0]
  }
};

export const InteractiveSection_8 = {
  args: {
    section: chapter8.sections[0]
  }
};
