
import React, { useEffect, useState } from "react";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number; 
}

interface HighScore {
  score: number;
  total: number;
  date: string;
  difficulty: string;
}

type GameState = "start" | "quiz" | "results";

const QuizApp: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>("start");

  useEffect(() => {
    console.log("Loading high scores (placeholder)");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 font-inter">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 text-center">
          Quiz Application
        </h1>

        <p className="text-center mt-4">Welcome! Waiting to start...</p>
      </div>
    </div>
  );
};

export default QuizApp;