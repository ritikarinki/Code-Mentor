const ReactQuest = [
  {
    id: 1,
    question: "What is React?",
    options: [
      "A JavaScript library",
      "A database",
      "A programming language",
      "An operating system"
    ],
    answer: "A JavaScript library",
    explanation: "React is a JavaScript library used to build user interfaces."
  },
  {
    id: 2,
    question: "Which company developed React?",
    options: ["Google", "Microsoft", "Facebook", "Amazon"],
    answer: "Facebook",
    explanation: "React was developed by Facebook (Meta)."
  },
  {
    id: 3,
    question: "Which function is used to manage state in functional components?",
    options: ["useState()", "useEffect()", "setState()", "useRef()"],
    answer: "useState()",
    explanation: "useState() is the Hook used to manage state."
  },
  {
    id: 4,
    question: "JSX stands for?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "Java XML",
      "JSON XML"
    ],
    answer: "JavaScript XML",
    explanation: "JSX allows writing HTML-like syntax inside JavaScript."
  },
  {
    id: 5,
    question: "Which Hook is used for side effects?",
    options: ["useState()", "useEffect()", "useMemo()", "useRef()"],
    answer: "useEffect()",
    explanation: "useEffect() handles API calls, timers, and other side effects."
  },
  {
    id: 6,
    question: "Props are used to?",
    options: [
      "Store state",
      "Pass data to components",
      "Create routes",
      "Handle events"
    ],
    answer: "Pass data to components",
    explanation: "Props allow parent components to send data to child components."
  },
  {
    id: 7,
    question: "React components should start with?",
    options: [
      "Lowercase letter",
      "Uppercase letter",
      "Number",
      "Special character"
    ],
    answer: "Uppercase letter",
    explanation: "React treats components starting with uppercase as custom components."
  },
  {
    id: 8,
    question: "Which Hook is used for routing?",
    options: [
      "useNavigate()",
      "useRoute()",
      "usePath()",
      "useHistory()"
    ],
    answer: "useNavigate()",
    explanation: "useNavigate() from React Router is used for navigation."
  },
  {
    id: 9,
    question: "React follows which architecture?",
    options: [
      "Component-based",
      "MVC",
      "Monolithic",
      "Layered"
    ],
    answer: "Component-based",
    explanation: "React applications are built using reusable components."
  },
  {
    id: 10,
    question: "Which command creates a React app using Vite?",
    options: [
      "npm create vite@latest",
      "npm install react",
      "npm start",
      "npm init react"
    ],
    answer: "npm create vite@latest",
    explanation: "Vite is the recommended way to create new React projects."
  }
];

export default ReactQuest;