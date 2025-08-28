import React, { useState } from "react";
import {
  CheckCircle,
  XCircle,
  Save,
  Eye,
  RefreshCw,
  Lightbulb,
  BookOpen,
  Users,
  ArrowLeft,
} from "lucide-react";
import { Button } from "./MCQ";

const QuestionInputForm = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [difficulty, setDifficulty] = useState("medium");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState([]);
  const [points, setPoints] = useState(10);
  const [showPreview, setShowPreview] = useState(false);

  const colors = {
    primary: "#0F7490",
    secondary: "#C9AE6C",
    accent: "#8B5CF6",
    background: "#F9FAFC",
    text: "#202938",
  };

  const difficultyOptions = [
    { value: "easy", label: "Easy", color: "from-green-400 to-green-500" },
    {
      value: "medium",
      label: "Medium",
      color: "from-yellow-400 to-yellow-500",
    },
    { value: "hard", label: "Hard", color: "from-red-400 to-red-500" },
  ];

  const categoryOptions = [
    "Mathematics",
    "Science",
    "History",
    "Geography",
    "Literature",
    "Physics",
    "Chemistry",
    "Biology",
  ];

  const handleSave = () => {
    console.log({
      question,
      answer,
      difficulty,
      category,
      tags,
      points,
    });
    // Add save logic here
  };

  return (
    <div
      className="min-h-screen p-6"
      style={{ backgroundColor: colors.background }}
    >
      <div className="max-w-6xl mx-auto">
      
        {/* ---------------------------------------------- */}

        {/* Header */}

        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Button
              type="text"
              className="text-[#0F7490] hover:bg-[#0F7490]/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Question Bank
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#202938] mb-2">
                Create True/False Question

              </h1>
              <p className="text-[#202938]/60 text-lg">
                Design engaging questions for your students
              </p>
            </div>
             <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-all duration-300 hover:scale-105"
                style={{
                  borderColor: colors.primary,
                  color: colors.primary,
                }}
              >
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </button>
              <button
                onClick={handleSave}
                className="flex items-center space-x-2 px-6 py-2 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105 shadow-lg"
                style={{ backgroundColor: colors.primary }}
              >
                <Save className="w-4 h-4" />
                <span>Save Question</span>
              </button>
            </div>
          </div>
        </div>

   

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Question Input */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-4">
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: `${colors.primary}20` }}
                >
                  <BookOpen
                    className="w-5 h-5"
                    style={{ color: colors.primary }}
                  />
                </div>
                <h2
                  className="text-xl font-semibold"
                  style={{ color: colors.text }}
                >
                  Question Content
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.text }}
                  >
                    Question Statement
                  </label>
                  <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Enter your true/false question here..."
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none transition-all duration-300 resize-none"
                    style={{
                      minHeight: "120px",
                      focusBorderColor: colors.primary,
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = colors.primary)
                    }
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>

                {/* Answer Selection */}
                <div>
                  <label
                    className="block text-sm font-medium mb-3"
                    style={{ color: colors.text }}
                  >
                    Correct Answer
                  </label>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setAnswer(true)}
                      className={`flex-1 flex items-center justify-center space-x-3 p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                        answer === true
                          ? "border-green-500 bg-green-50 shadow-lg"
                          : "border-gray-200 hover:border-green-300"
                      }`}
                    >
                      <CheckCircle
                        className={`w-6 h-6 ${
                          answer === true ? "text-green-500" : "text-gray-400"
                        }`}
                      />
                      <span
                        className={`font-medium ${
                          answer === true ? "text-green-700" : "text-gray-600"
                        }`}
                      >
                        True
                      </span>
                    </button>

                    <button
                      onClick={() => setAnswer(false)}
                      className={`flex-1 flex items-center justify-center space-x-3 p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                        answer === false
                          ? "border-red-500 bg-red-50 shadow-lg"
                          : "border-gray-200 hover:border-red-300"
                      }`}
                    >
                      <XCircle
                        className={`w-6 h-6 ${
                          answer === false ? "text-red-500" : "text-gray-400"
                        }`}
                      />
                      <span
                        className={`font-medium ${
                          answer === false ? "text-red-700" : "text-gray-600"
                        }`}
                      >
                        False
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Settings */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-4">
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: `${colors.accent}20` }}
                >
                  <Lightbulb
                    className="w-5 h-5"
                    style={{ color: colors.accent }}
                  />
                </div>
                <h2
                  className="text-xl font-semibold"
                  style={{ color: colors.text }}
                >
                  Question Settings
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Category */}
                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.text }}
                  >
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none transition-all duration-300"
                    style={{ focusBorderColor: colors.primary }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = colors.primary)
                    }
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  >
                    <option value="">Select Category</option>
                    {categoryOptions.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Points */}
                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.text }}
                  >
                    Points
                  </label>
                  <input
                    type="number"
                    value={points}
                    onChange={(e) => setPoints(parseInt(e.target.value))}
                    min="1"
                    max="100"
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none transition-all duration-300"
                    style={{ focusBorderColor: colors.primary }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = colors.primary)
                    }
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>
              </div>

              {/* Difficulty */}
              <div className="mt-6">
                <label
                  className="block text-sm font-medium mb-3"
                  style={{ color: colors.text }}
                >
                  Difficulty Level
                </label>
                <div className="flex space-x-3">
                  {difficultyOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setDifficulty(option.value)}
                      className={`flex-1 p-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
                        difficulty === option.value
                          ? `bg-gradient-to-r ${option.color} text-white shadow-lg`
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Preview Card */}
            {showPreview && (
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-4">
                  <div
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: `${colors.secondary}20` }}
                  >
                    <Eye
                      className="w-5 h-5"
                      style={{ color: colors.secondary }}
                    />
                  </div>
                  <h3
                    className="text-lg font-semibold"
                    style={{ color: colors.text }}
                  >
                    Preview
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-gray-700">
                      {question || "Your question will appear here..."}
                    </p>
                  </div>

                  <div className="flex space-x-2">
                    <button className="flex-1 p-2 border-2 border-green-300 rounded-lg text-green-700 text-sm">
                      True
                    </button>
                    <button className="flex-1 p-2 border-2 border-red-300 rounded-lg text-red-700 text-sm">
                      False
                    </button>
                  </div>

                  {answer !== null && (
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="text-gray-600">Correct Answer:</span>
                      <span
                        className={`font-medium ${
                          answer ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {answer ? "True" : "False"}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Stats Card */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-4">
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: `${colors.primary}20` }}
                >
                  <Users
                    className="w-5 h-5"
                    style={{ color: colors.primary }}
                  />
                </div>
                <h3
                  className="text-lg font-semibold"
                  style={{ color: colors.text }}
                >
                  Question Bank
                </h3>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Questions</span>
                  <span
                    className="font-semibold"
                    style={{ color: colors.text }}
                  >
                    87
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">True/False</span>
                  <span
                    className="font-semibold"
                    style={{ color: colors.text }}
                  >
                    34
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">This Category</span>
                  <span
                    className="font-semibold"
                    style={{ color: colors.text }}
                  >
                    {category ? "12" : "0"}
                  </span>
                </div>
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-blue-800">
                  Pro Tips
                </h3>
              </div>

              <ul className="space-y-2 text-sm text-blue-700">
                <li>• Keep statements clear and unambiguous</li>
                <li>• Avoid double negatives</li>
                <li>• Test both true and false scenarios</li>
                <li>• Consider common misconceptions</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionInputForm;
