import React from "react";

interface ProgressBarProps {
  current: number; 
  total: number;   
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const progress = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
      <div
        className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
        style={{ width: `${progress}%` }}
      ></div>
      <p className="text-sm text-gray-600 mt-2 text-center">
        Question {current} of {total}
      </p>
    </div>
  );
};

export default ProgressBar;