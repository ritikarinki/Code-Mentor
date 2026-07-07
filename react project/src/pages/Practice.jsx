import React from "react";
import Html from "../data/Html";
import { useState } from "react";
import Css from "../data/Css";
import Relatedtopics from "../data/Relatedtopics";
import { useEffect } from "react";
import Js from "../data/Js";
import Node from "../data/Node";
import expressQuestions from "../data/Express";
import mongoQuestions from "../data/Mongo";

// import JavaScriptQuestions from "../data/JavaScript";
import ReactQuest from "../data/React";
// import NodeQuestions from "../data/Node";
// import MongoQuestions from "../data/MongoDB";


const Practice = () => {

  
const [selectedTopic, setSelectedTopic] = useState("HTML");
const relatedTopicsdata = Relatedtopics[selectedTopic];


const questionData = {
HTML: Html,
CSS: Css,
JavaScript:Js,
React: ReactQuest,
Node: Node,
Express: expressQuestions,
MongoDB: mongoQuestions
};

const [currentQuestion,setCurrentQuestion]=useState(0);
const questions = questionData[selectedTopic];
const question=questions[currentQuestion];




const topics = [
"HTML",
"CSS",
"JavaScript",
"React",
"Node",
"Express",
"MongoDB"
// "Node.js",
// "MongoDB"
];



const relatedTopics = [
"HTML Headings",
"HTML Elements",
"HTML Text Formatting"
];

const handleSkip = () => {
  if (currentQuestion < questions.length - 1) {
    setCurrentQuestion(currentQuestion + 1);
    setSelectedAnswer("");
    setShowAnswer(false);
  }
};
const [selectedAnswer, setSelectedAnswer] = useState("");
const [showAnswer, setShowAnswer] = useState(false);

const [answeredQuestions, setAnsweredQuestions] = useState([]);
const [score, setScore] = useState(0);
const isAnswered = answeredQuestions.includes(question.id);

const progress = Math.round(
  (answeredQuestions.length / questions.length) * 100
);

const handleSubmit = async () => {
  if (!showAnswer) {
    setShowAnswer(true);

    if (
      selectedAnswer === question.answer &&
      !answeredQuestions.includes(question.id)
    ) {
      setAnsweredQuestions([
        ...answeredQuestions,
          question.id
      ]);
       await updatePractice(selectedTopic);
    }
  }
};

const updatePractice = async (topic) => {

  const response = await fetch("http://localhost:3000/update-practice", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: localStorage.getItem("email"),
      topic,
      questionId: question.id,
      correct: selectedAnswer === question.answer
    })
  });
  const data = await response.json();
  setAnsweredQuestions(data.completedQuestions);
  setScore(data.score);

  console.log(data);

}



useEffect(() => {

  const fetchPractice = async () => {

    const response = await fetch(
      `http://localhost:3000/practice/${localStorage.getItem("email")}/${selectedTopic}`
    );

    const data = await response.json();

    setAnsweredQuestions(data.completedQuestions || []);
    setScore(data.score || 0);

  };

  fetchPractice();

}, [selectedTopic]);

useEffect(() => {
  if (isAnswered) {
    setShowAnswer(true);
  } else {
    setShowAnswer(false);
    setSelectedAnswer("");
  }
}, [currentQuestion, answeredQuestions]);



return ( <div className='relative left-70 top-3 max-w-6xl mr-10 min-h-screen bg-gray-100 flex flex-col rounded-2xl'>

<div className="bg-gray-100 min-h-screen p-6">


  {/* Heading */}
  <div className="mb-6">
    <h1 className="text-4xl font-bold">
      Practice
    </h1>

    <p className="text-gray-500">
      Sharpen your coding skills by solving challenges
    </p>
  </div>

  {/* Topic Buttons */}
  <div className="flex gap-4 flex-wrap mb-6">

    {topics.map((topic, index) => (
  <button
    key={index}
    onClick={() => {
      setSelectedTopic(topic);
      setCurrentQuestion(0);
    }}
    className={`px-5 py-2 rounded-full ${
      selectedTopic === topic
        ? "bg-blue-600 text-white"
        : "bg-white border"
    }`}
  >
    {topic}
  </button>
))}

  </div>

  <div className="flex gap-6">

    {/* Question Card */}
    <div className="w-3/4 bg-white rounded-2xl p-6 shadow-md">

      <div className="flex justify-between mb-4">

        <h2 className="font-bold text-xl">
          Question {currentQuestion+1} of {questions.length}
        </h2>

        <h2 className="text-blue-600 font-semibold">
          10 Points
        </h2>

      </div>

      <div className="w-full bg-gray-200 h-2 rounded-full mb-8">
       <div
  className="bg-blue-600 h-2 rounded-full"
  style={{
    width: `${progress}%`
  }}
></div>
      </div>

      <h2 className="text-2xl font-semibold mb-6">
        {question.question}
      </h2>

      <div className="flex flex-col gap-4">

        {question.options.map((option, index) => (
  <div
    key={index}
    onClick={() => {
  if (!showAnswer && !isAnswered) {
    setSelectedAnswer(option);
  }
}}
    className={`p-4 rounded-xl cursor-pointer border transition-all

      ${
        !showAnswer && selectedAnswer === option
          ? "border-blue-500 bg-blue-50"
          : ""
      }

      ${
        showAnswer && option === question.answer
          ? "bg-green-200 border-green-600"
          : ""
      }

      ${
        showAnswer &&
        option === selectedAnswer &&
        option !== question.answer
          ? "bg-red-200 border-red-600"
          : ""
      }

      ${
        !showAnswer && selectedAnswer !== option
          ? "hover:bg-gray-50"
          : ""
      }
    `}
  >
    {option}
  </div>
))}
      </div>

      <div className="flex justify-between mt-8">

       <button
  onClick={handleSubmit}
  disabled={isAnswered}
  className="bg-blue-600 text-white px-6 py-3 rounded-lg"
>
  Submit Answer
</button>

        <button onClick={handleSkip} 
        className="text-blue-600 font-semibold">
          Next Question →
        </button>

      </div>

    </div>

    {/* Right Section */}
    <div className="w-1/4 flex flex-col gap-5">

      <div className="bg-white rounded-2xl p-5 shadow-md">

        <h2 className="font-bold text-xl mb-4">
          Your Progress
        </h2>

        <div className="w-28 h-28 rounded-full border-8 border-blue-500 flex items-center justify-center mx-auto">
          <span className="font-bold text-2xl">
            {progress}%
          </span>
        </div>

        <p className="text-center mt-4">
           {answeredQuestions.length} / {questions.length}  Solved
        </p>

      </div>

      <div className="bg-white rounded-2xl p-5 shadow-md">

        <h2 className="font-bold text-xl mb-4">
          Score Card
        </h2>

        <h1 className="text-4xl font-bold text-blue-600">
          {score} / 100
        </h1>

      </div>

      <div className="bg-white rounded-2xl p-5 shadow-md">

        <h2 className="font-bold text-xl mb-4">
          Related Topics
        </h2>

        <div className="flex flex-col gap-3 text-gray-600">

          {relatedTopicsdata.map((topic, index) => (
            <p key={index}>
              {topic}
            </p>
          ))}

        </div>

      </div>

    </div>

  </div>

</div>
{showAnswer && (
<div className="mt-6 bg-white rounded-2xl p-6 shadow-md">

  <h2 className="font-bold text-xl mb-4">
    Answer Explanation
  </h2>

  <p className="text-gray-600 leading-7">
    {question.explanation}
  </p>

  <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
    <h3 className="font-semibold text-blue-700">
      Correct Answer:
    </h3>

    <p className="text-gray-700 mt-2">
     {question.answer}
    </p>
  </div>

</div>
)}
</div>



);
};

export default Practice;
