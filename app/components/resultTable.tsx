import React from "react";
import { CheckCircle, XCircle } from "lucide-react";

export type Difficulty = "easy" | "medium" | "hard";

export interface Question {
  id: number; 
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: Difficulty;
  originalCorrect?: string;
}

interface ResultsTableProps {
  questions: Question[];
  answers: (number | null)[]; 
}

const ResultsTable: React.FC<ResultsTableProps> = ({ questions, answers }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Quiz Results</h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 px-2 font-semibold text-gray-700">
                Question
              </th>
              <th className="text-left py-3 px-2 font-semibold text-gray-700">
                Your Answer
              </th>
              <th className="text-left py-3 px-2 font-semibold text-gray-700">
                Correct Answer
              </th>
              <th className="text-center py-3 px-2 font-semibold text-gray-700">
                Result
              </th>
            </tr>
          </thead>
          <tbody>
            {questions.map((q, index) => {
              const key = q.id; 
              const userAnswer = answers[index];
              const isCorrect =
                userAnswer !== null && userAnswer === q.correctAnswer;

              const getUserAnswerText = () => {
                if (userAnswer === null) return "No answer";
                if (userAnswer >= 0 && userAnswer < q.options.length) {
                  return q.options[userAnswer];
                }
                return "Invalid Answer Index"; 
              };

              const getCorrectAnswerText = () => {
                if (q.correctAnswer >= 0 && q.correctAnswer < q.options.length) {
                  return q.options[q.correctAnswer];
                }
                return "Invalid Correct Answer Index";
              };

              return (
                <tr
                  key={key} 
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-4 px-2">
                    <div className="font-medium text-gray-800 mb-1">
                      Q{index + 1}
                    </div>
                    <div className="text-sm text-gray-600 line-clamp-2">
                      {q.question}
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        userAnswer !== null
                          ? isCorrect
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {getUserAnswerText()}
                    </span>
                  </td>
                  <td className="py-4 px-2">
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">
                      {getCorrectAnswerText()}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-center">
                    {userAnswer !== null ? (
                      isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-green-600 mx-auto" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 mx-auto" />
                      )
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultsTable;