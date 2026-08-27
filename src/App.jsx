import React from "react";
import Quiz from "./components/Quiz";

const App = () => {
  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-200 px-5 py-7 w-full">
      <div className="max-w-4xl bg-gray-100 p-2 rounded-2xl shadow border border-gray-400 w-full">
        <Quiz />
      </div>
    </div>
  );
};

export default App;
