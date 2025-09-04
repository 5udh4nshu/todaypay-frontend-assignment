"use client"
import React, { useEffect, useState, useCallback } from "react";
import { RotateCcw, ArrowRight } from "lucide-react";
import ProgressBar from "./progressBar";
import QuizCard from "./quizCard";
import ResultsTable from "./resultTable";
import LoadingSpinner from "./loading-snipper";
import { fetchQuestions } from "./fetchquestion"; 

interface Question {
  id: number; 
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: Difficulty;
  originalCorrect?: string;
}

type Difficulty = "easy" | "medium" | "hard";
type GameState = "start" | "quiz" | "results";

interface HighScore {
  score: number;
  total: number;
  date: string;
  difficulty: Difficulty;
}


const QuizApp: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>("start");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [timerEnabled, setTimerEnabled] = useState<boolean>(false);
  const [highScores, setHighScores] = useState<HighScore[]>([]);

  
  useEffect(() => {
    const saved = localStorage.getItem("quizHighScores");
    if (saved) {
      try {
        const parsedScores: unknown = JSON.parse(saved);
        if (Array.isArray(parsedScores)) {
          const validatedScores: HighScore[] = parsedScores
            .map((item) => {
              if (
                typeof item === "object" &&
                item !== null &&
                typeof item.score === "number" &&
                typeof item.total === "number" &&
                typeof item.date === "string" &&
                (item.difficulty === "easy" ||
                  item.difficulty === "medium" ||
                  item.difficulty === "hard")
              ) {
                return item as HighScore;
              }
              console.warn("Invalid high score item found in localStorage:", item);
              return null;
            })
            .filter((item): item is HighScore => item !== null); 
          setHighScores(validatedScores);
        } else {
          console.warn("High scores data in localStorage is not an array:", parsedScores);
          setHighScores([]); 
        }
      } catch (e) {
        console.error("Failed to parse high scores from localStorage", e);
        setHighScores([]); 
      }
    }
  }, []);

  const handleAnswer = useCallback(
    (answerIndex: number | null) => {
      if (gameState !== "quiz") return;

      const newAnswers = [...answers];
      newAnswers[currentQuestion] = answerIndex;
      setAnswers(newAnswers);
      setSelectedAnswer(answerIndex);
    },
    [answers, currentQuestion, gameState]
  );

  const finishQuiz = useCallback(() => {
    const finalScore = answers.reduce((acc: number, answer, index) => {
      const question = questions[index];
      if (question && answer !== null && answer === question.correctAnswer) {
        return acc + 1;
      }
      return acc;
    }, 0); 

    setScore(finalScore);

    const newScore: HighScore = {
      score: finalScore,
      total: questions.length,
      date: new Date().toLocaleDateString(),
      difficulty,
    };

    const updatedHighScores = [...highScores, newScore]
      .sort((a, b) => {
        const aRatio = (a.score || 0) / (a.total || 1); 
        const bRatio = (b.score || 0) / (b.total || 1);
        return bRatio - aRatio;
      })
      .slice(0, 5); 

    setHighScores(updatedHighScores);
    localStorage.setItem("quizHighScores", JSON.stringify(updatedHighScores));

    setGameState("results");
  }, [answers, questions, difficulty, highScores]);

  const nextQuestion = useCallback(() => {
    if (selectedAnswer === null && !timerEnabled) {
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(answers[currentQuestion + 1] ?? null);
      if (timerEnabled) {
        setTimeLeft(30); 
      }
    } else {
      finishQuiz();
    }
  }, [currentQuestion, questions.length, answers, selectedAnswer, timerEnabled, finishQuiz]);

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (gameState === "quiz" && timerEnabled && timeLeft !== null && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === null) return null;
          if (prev <= 1) {
            handleAnswer(null); 
            nextQuestion();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval); 
    };
  }, [gameState, timerEnabled, timeLeft, handleAnswer, nextQuestion]); 

  const startQuiz = async () => {
    setLoading(true);
    try {
      const fetchedQuestions: Question[] = await fetchQuestions(difficulty, 8);
      setQuestions(fetchedQuestions);
      setAnswers(new Array(fetchedQuestions.length).fill(null)); 
      setCurrentQuestion(0);
      setSelectedAnswer(null); 
      setScore(0);
      setGameState("quiz");
      if (timerEnabled) {
        setTimeLeft(30); 
      }
    } catch (error) {
      console.error("Failed to load questions:", error);
      setGameState("start"); 
    } finally {
      setLoading(false);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
      setSelectedAnswer(answers[currentQuestion - 1] ?? null);
      if (timerEnabled) {
        setTimeLeft(30); 
      }
    }
  };

  const restartQuiz = () => {
    setGameState("start");
    setQuestions([]);
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setScore(0);
    setTimeLeft(null); 
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 font-inter">
      <div className="container mx-auto px-4 py-8">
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
                <div>
                  <label
                    htmlFor="difficulty-select"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Difficulty Level
                  </label>
                  <select
                    id="difficulty-select" 
                    value={difficulty}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      setDifficulty(e.target.value as Difficulty)
                    }
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <div className="flex items-center justify-center">
                  <input
                    type="checkbox"
                    id="timer"
                    checked={timerEnabled}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setTimerEnabled(e.target.checked)
                    }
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
        {gameState === "quiz" && questions.length > 0 && (
          <div>
            <ProgressBar current={currentQuestion + 1} total={questions.length} />
            <QuizCard
              question={questions[currentQuestion]}
              onAnswer={handleAnswer}
              selectedAnswer={selectedAnswer}
              onNext={nextQuestion}
              onPrevious={previousQuestion}
              isFirst={currentQuestion === 0}
              isLast={currentQuestion === questions.length - 1}
              timeLeft={timerEnabled ? timeLeft : null}
            />
          </div>
        )}

        {gameState === "results" && (
          <div className="space-y-8">
            <div className="text-center bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Quiz Complete!
              </h2>
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {score}/{questions.length}
              </div>
              <p className="text-gray-600 mb-6">
                You scored {Math.round((score / questions.length) * 100)}%
              </p>

              <button
                onClick={restartQuiz}
                className="flex items-center justify-center w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Take Quiz Again
              </button>
            </div>

            <ResultsTable questions={questions} answers={answers} />
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizApp;