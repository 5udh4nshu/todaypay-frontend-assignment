// src/QuizApp.tsx
import React, { useEffect, useState } from "react";
import { RotateCcw, ArrowRight } from "lucide-react"; 

// Types
interface Question {
  question: string;
  options: string[];
  correctAnswer: number; // index of correct option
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
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">(
    "easy"
  );
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [timerEnabled, setTimerEnabled] = useState<boolean>(false);
  const [highScores, setHighScores] = useState<HighScore[]>([]);

  // Load high scores from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("quizHighScores");
    if (saved) {
      setHighScores(JSON.parse(saved) as HighScore[]);
    }
  }, []);

  // Placeholder for start quiz function
  const startQuiz = async () => {
    setLoading(true);
    console.log("Starting quiz with difficulty:", difficulty, "timer:", timerEnabled);
    // Simulate async operation
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    setGameState("quiz"); // Just transition for now
  };

  // Placeholder for handle answer
  const handleAnswer = (answerIndex: number | null) => {
    console.log("Answer selected:", answerIndex);
    setSelectedAnswer(answerIndex); // Just set the selected answer for now
  };

  // Placeholder for next question
  const nextQuestion = () => {
    console.log("Next question clicked");
    // Placeholder logic:
    // If not last question, increment currentQuestion
    // If last question, call finishQuiz (placeholder)
    setCurrentQuestion((prev) => prev + 1); // This will eventually cause an out-of-bounds error
  };

  // Placeholder for previous question
  const previousQuestion = () => {
    console.log("Previous question clicked");
    // Placeholder logic:
    // If not first question, decrement currentQuestion
    setCurrentQuestion((prev) => Math.max(0, prev - 1));
  };

  // Placeholder for finish quiz
  const finishQuiz = () => {
    console.log("Finishing quiz");
    setGameState("results");
  };

  // Placeholder for restart quiz
  const restartQuiz = () => {
    console.log("Restarting quiz");
    setGameState("start");
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 font-inter">
      <div className="container mx-auto px-4 py-8">
        {/* Start screen */}
        {gameState === "start" && (
          <div className="text-center max-w-md mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">
                Quiz Challenge
              </h1>
              <p className="text-gray-600 mb-8">
                Test your knowledge with our interactive quiz!
              </p>

              <div className="space-y-4 mb-8">
                {/* Difficulty selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Difficulty Level
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) =>
                      setDifficulty(e.target.value as "easy" | "medium" | "hard")
                    }
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>

                {/* Timer toggle */}
                <div className="flex items-center justify-center">
                  <input
                    type="checkbox"
                    id="timer"
                    checked={timerEnabled}
                    onChange={(e) => setTimerEnabled(e.target.checked)}
                    className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="timer" className="text-sm text-gray-700">
                    Enable 30-second timer per question
                  </label>
                </div>
              </div>

              <button
                onClick={startQuiz}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                <ArrowRight className="w-4 h-4 mr-2" />
                Start Quiz
              </button>

              {highScores.length > 0 && (
                <div className="mt-8 text-left">
                  <h3 className="font-semibold text-gray-800 mb-3">
                    High Scores
                  </h3>
                  <div className="space-y-2">
                    {highScores.map((hs, index) => (
                      <div
                        key={index}
                        className="flex justify-between text-sm text-gray-600"
                      >
                        <span>
                          {hs.score}/{hs.total} ({hs.difficulty})
                        </span>
                        <span>{hs.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Placeholder for Quiz screen */}
        {gameState === "quiz" && (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Quiz in Progress!</h2>
            <p>Ready for questions...</p>
            <button onClick={previousQuestion}>Previous (dummy)</button>
            <button onClick={nextQuestion}>Next (dummy)</button>
          </div>
        )}

        {/* Placeholder for Results screen */}
        {gameState === "results" && (
          <div className="text-center">
            <h2 className="2xl font-bold mb-4">Quiz Results!</h2>
            <button onClick={restartQuiz}>Restart Quiz (dummy)</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizApp;