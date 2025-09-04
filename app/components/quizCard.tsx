import React from "react";
import { Clock, ChevronLeft, ChevronRight } from "lucide-react";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number; 
}

interface QuizCardProps {
  question: Question; 
  onAnswer: (answerIndex: number | null) => void; 
  selectedAnswer: number | null; 
  onNext: () => void; 
  onPrevious: () => void; 
  isFirst: boolean; 
  isLast: boolean; 
  timeLeft: number | null; 
}
const QuizCard: React.FC<QuizCardProps> = ({
  question,
  onAnswer,
  selectedAnswer,
  onNext,
  onPrevious,
  isFirst,
  isLast,
  timeLeft,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
      {timeLeft !== null && (
        <div className="flex items-center justify-center mb-4 text-orange-600">
          <Clock className="w-4 h-4 mr-2" />
          <span className="font-mono text-lg">{timeLeft}s</span>
        </div>
      )}

      <h2 className="text-xl font-semibold mb-6 text-gray-800 leading-relaxed">
        {question.question}
      </h2>

      <div className="space-y-3 mb-8">
        {question.options.map((option, index) => (
          <button
            key={index} 
            onClick={() => onAnswer(index)}
            className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
              selectedAnswer === index
                ? "border-blue-500 bg-blue-50 text-blue-700"
                : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            <span className="font-medium mr-3 text-gray-500">
              {String.fromCharCode(65 + index)}.
            </span>
            {option}
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <button
          onClick={onPrevious}
          disabled={isFirst}
          className={`flex items-center px-4 py-2 rounded-lg ${
            isFirst
              ? "text-gray-400 cursor-not-allowed"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Previous
        </button>

        <button
          onClick={onNext}
          disabled={selectedAnswer === null && timeLeft === null} 
          className={`flex items-center px-6 py-2 rounded-lg font-medium ${
            selectedAnswer === null && timeLeft === null
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {isLast ? "Finish Quiz" : "Next"}
          {!isLast && <ChevronRight className="w-4 h-4 ml-1" />}
        </button>
      </div>
    </div>
  );
};

export default QuizCard;