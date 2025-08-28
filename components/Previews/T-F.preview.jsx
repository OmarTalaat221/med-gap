"use client";

import React, { useState } from "react";
import { Flag } from "lucide-react";

const TrueFalsePrev = ({ question }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showKeywords, setShowKeywords] = useState(false);
  const [showHelpText, setShowHelpText] = useState(false);
  const [highlightedKeyword, setHighlightedKeyword] = useState(null);

  const handleAnswerChange = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleShowHint = () => {
    setShowHint(!showHint);
  };

  const handleShowKeywords = () => {
    setShowKeywords(!showKeywords);
    if (showKeywords) {
      setHighlightedKeyword(null);
    }
  };

  const handleKeywordClick = (keyword) => {
    setHighlightedKeyword(highlightedKeyword === keyword ? null : keyword);
  };

  const handleShowHelpText = () => {
    setShowHelpText(!showHelpText);
  };

  // Fallback question data if none provided
  const currentQuestion = question || {
    id: 1,
    question: "The Earth is flat.",
    type: "True/False",
    correctAnswer: false,
    explanation: "The Earth is spherical (oblate spheroid), not flat.",
    difficulty: "Easy",
    hint: "Consider what we know from space exploration and basic physics.",
    keywords: ["Earth", "shape", "geography", "science", "planet"],
    help_text:
      "The Earth's spherical shape can be observed through various phenomena.",
  };

  return (
    <div className="p-4">
      <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-lg border border-white/20 p-4">
        {/* Question Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">True/False Question</span>
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${
                currentQuestion.difficulty === "Easy"
                  ? "bg-green-100 text-green-700"
                  : currentQuestion.difficulty === "Medium"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {currentQuestion.difficulty}
            </span>
            <span className="px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700">
              T/F
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleShowHint}
              className={`p-2 rounded-lg transition-colors ${
                showHint
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
              title="Show Hint"
            >
              💡
            </button>
            <button
              onClick={handleShowKeywords}
              className={`p-2 rounded-lg transition-colors ${
                showKeywords
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
              title="Show Keywords"
            >
              🔑
            </button>
            <button
              onClick={handleShowHelpText}
              className={`p-2 rounded-lg transition-colors ${
                showHelpText
                  ? "bg-purple-100 text-purple-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
              title="Show Help"
            >
              ❓
            </button>
          </div>
        </div>

        {/* Help Features */}
        {(showHint || showKeywords || showHelpText) && (
          <div className="mb-4 space-y-3">
            {showHint && (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-3 shadow-md">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-400 to-blue-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">💡</span>
                  </div>
                  <span className="text-blue-700 font-bold text-sm">Hint</span>
                </div>
                <p className="text-blue-800 text-sm leading-relaxed">
                  {currentQuestion.hint}
                </p>
              </div>
            )}

            {showKeywords && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-3 shadow-md">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">🔑</span>
                  </div>
                  <span className="text-green-700 font-bold text-sm">
                    Keywords
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentQuestion.keywords?.map((keyword, index) => (
                    <button
                      key={index}
                      onClick={() => handleKeywordClick(keyword)}
                      className={`px-2 py-1 text-xs rounded-lg transition-all ${
                        highlightedKeyword === keyword
                          ? "bg-blue-200 text-blue-800 shadow-md border-2 border-blue-400"
                          : "bg-green-200 text-green-800 hover:bg-green-300"
                      }`}
                    >
                      {keyword}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {showHelpText && (
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-3 shadow-md">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">❓</span>
                  </div>
                  <span className="text-purple-700 font-bold text-sm">
                    Help
                  </span>
                </div>
                <p className="text-purple-800 text-sm leading-relaxed">
                  {currentQuestion.help_text}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Question Text */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 leading-relaxed">
            {(() => {
              const questionText = currentQuestion.question;
              let highlightedText = questionText;

              // Apply keyword highlighting when keywords panel is open
              if (showKeywords && currentQuestion.keywords) {
                currentQuestion.keywords.forEach((keyword) => {
                  const regex = new RegExp(`\\b${keyword}\\b`, "gi");
                  highlightedText = highlightedText.replace(regex, (match) => {
                    const isHighlighted =
                      highlightedKeyword &&
                      keyword
                        .toLowerCase()
                        .includes(highlightedKeyword.toLowerCase());
                    return `<span class="px-1 rounded font-medium transition-colors ${
                      isHighlighted
                        ? "bg-blue-300 text-blue-900 border-2 border-blue-500"
                        : "bg-yellow-200"
                    }">${match}</span>`;
                  });
                });
              }

              // Split by HTML tags to preserve highlighting
              const parts = highlightedText.split(/(<span[^>]*>.*?<\/span>)/);

              return parts.map((part, index) => {
                if (part.startsWith("<span")) {
                  // This is a highlighted keyword - render as HTML
                  return (
                    <span
                      key={index}
                      dangerouslySetInnerHTML={{ __html: part }}
                    />
                  );
                } else {
                  // This is regular text - split into words
                  return part.split(" ").map((word, wordIndex) => (
                    <span key={`${index}-${wordIndex}`}>
                      {word}
                      {wordIndex < part.split(" ").length - 1 ? " " : ""}
                    </span>
                  ));
                }
              });
            })()}
          </h3>
        </div>

        {/* True/False Answer Options */}
        <div className="space-y-2">
          {["True", "False"].map((option, index) => {
            const boolValue = index === 0; // True = index 0, False = index 1
            return (
              <label
                key={index}
                className={`flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 transform hover:scale-102 ${
                  selectedAnswer === boolValue
                    ? "border-[#0F7490] bg-[#0F7490] text-white shadow-md"
                    : "border-gray-200 hover:border-[#0F7490] hover:bg-[#0F7490]/10"
                }`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion.id}`}
                  value={boolValue}
                  checked={selectedAnswer === boolValue}
                  onChange={() => handleAnswerChange(boolValue)}
                  className="w-4 h-4 text-[#0F7490] focus:ring-[#0F7490]"
                />
                <span
                  className={`font-medium text-sm ${
                    selectedAnswer === boolValue
                      ? "text-white"
                      : "text-gray-700"
                  }`}
                >
                  {option}
                </span>
              </label>
            );
          })}
        </div>

        {/* Show correct answer and explanation if needed */}
        {currentQuestion.explanation && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-start space-x-2">
              <span className="text-sm font-medium text-gray-600">
                Explanation:
              </span>
            </div>
            <p className="text-sm text-gray-700 mt-1 leading-relaxed">
              {currentQuestion.explanation}
            </p>
            <div className="mt-2 text-xs text-gray-500">
              Correct Answer:{" "}
              <span className="font-medium text-green-600">
                {currentQuestion.correctAnswer ? "True" : "False"}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrueFalsePrev;
