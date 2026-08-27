import React, { useState } from "react";
import Question from "./Question";

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const question = Question[index];

  const HandleNext = () => {
    if (index < Question.length - 1) {
      setIndex(index + 1);
      setSelectedAnswer(null);
      setLock(false);
    } else {
      setResults(true);
    }
  };

  const HandleChecker = (answer) => {
    if (lock === false) {
      setSelectedAnswer(answer);
      setLock(true);
      if (question.answer === answer) {
        setScore(score + 1);
      }
    }
  };

  const HandleReset = () => {
    setIndex(0);
    setLock(false);
    setResults(0);
    setSelectedAnswer(null);
    setScore(0);
  };
  return (
    <div>
      <h1 className="mb-3 capitalize text-2xl font-bold border-b border-b-gray-400 p-1 ">
        quiz app
      </h1>
      {results ? (
        <></>
      ) : (
        <>
          <div>
            <h1 className="mb-2 font-semibold">
              {index + 1}.{question.question}
            </h1>
            <ul>
              <li
                onClick={() => HandleChecker(question.option1)}
                className={` p-2 rounded shadow border border-gray-500 my-2 ${
                  lock
                    ? question.option1 === question.answer
                      ? "bg-green-400 border-gray-200"
                      : selectedAnswer === question.option1
                        ? "bg-red-500 border-red-100"
                        : "bg-gray-200 "
                    : "bg-gray-100"
                }`}
              >
                {question.option1}
              </li>
              <li
                onClick={() => HandleChecker(question.option2)}
                className={` p-2 rounded shadow border border-gray-500 my-2 ${
                  lock
                    ? question.option2 === question.answer
                      ? "bg-green-400 border-gray-200"
                      : selectedAnswer === question.option2
                        ? "bg-red-500 border-red-100"
                        : "bg-gray-200 "
                    : "bg-gray-100"
                }`}
              >
                {question.option2}
              </li>
              <li
                onClick={() => HandleChecker(question.option3)}
                className={` p-2 rounded shadow border border-gray-500 my-2 ${
                  lock
                    ? question.option3 === question.answer
                      ? "bg-green-400 border-gray-200"
                      : selectedAnswer === question.option3
                        ? "bg-red-500 border-red-300"
                        : "bg-gray-200 "
                    : "bg-gray-100"
                }`}
              >
                {question.option3}
              </li>
              <li
                onClick={() => HandleChecker(question.option4)}
                className={` p-2 rounded shadow border border-gray-500 my-2 ${
                  lock
                    ? question.option4 === question.answer
                      ? "bg-green-400 border-gray-200"
                      : selectedAnswer === question.option4
                        ? "bg-red-500 border-red-300"
                        : "bg-gray-200 "
                    : "bg-gray-100"
                }`}
              >
                {question.option4}
              </li>
            </ul>
            <div className="flex justify-end">
              <button
                onClick={HandleNext}
                className="bg-blue-500 px-5 capitalize text-lg rounded shadow text-white cursor-pointer py-1"
              >
                {index === Question.length - 1 ? "finish" : "next"}
              </button>
            </div>
            <h2 className="text-2xl font-semibold">
              <span className="mx-1"> you scored</span>
              {score} of {Question.length}
            </h2>
          </div>
        </>
      )}

      {results ? (
        <>
          <div className=" text-center ">
            <h1 className="flex flex-col mb-2">
              you scored {score} out of {Question.length}
            </h1>
            <button
              onClick={HandleReset}
              className="bg-blue-500 px-5 capitalize text-lg rounded shadow text-white cursor-pointer py-1"
            >
              {index === Question.length - 1 ? "reset" : "next"}
            </button>
          </div>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};

export default Quiz;
