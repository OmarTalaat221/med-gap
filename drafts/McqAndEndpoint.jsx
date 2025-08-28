"use client";
import React, { useMemo, useState } from "react";
import { BarChart3, Book, PlusIcon } from "lucide-react";
import BreadcrumbsShowcase from "./../components/ui/BreadCrumbs";
import { Modal, Upload, message } from "antd";
import { CameraOutlined, DeleteOutlined } from "@ant-design/icons";
import Jodit from "@/components/Jodit/Jodit";

// Mock data for demonstration
const subjects = [
  {
    code: "math",
    name: "Mathematics",
    units: [
      {
        name: "algebra",
        topics: [{ name: "Linear Equations" }],
      },
    ],
  },
];

// Icons as inline SVG components
const Plus = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 4v16m8-8H4"
    />
  </svg>
);

const Minus = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M20 12H4"
    />
  </svg>
);

const Save = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
    />
  </svg>
);

const Eye = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
    />
  </svg>
);

const Settings = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const AlertCircle = () => (
  <svg
    className="w-3 h-3"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="10" strokeWidth={2} />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4m0 4h.01"
    />
  </svg>
);

const CheckCircle2 = () => (
  <svg
    className="w-8 h-8"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const CheckSquare = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const Square = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeWidth={2} />
  </svg>
);

const XSquare = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeWidth={2} />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 9l6 6m0-6l-6 6"
    />
  </svg>
);

export const Button = ({
  children,
  type = "default",
  size = "default",
  className = "",
  onClick,
  disabled = false,
  loading = false,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const sizeClasses = {
    small: "px-3 py-1.5 text-sm",
    default: "px-4 py-2 text-sm",
    large: "px-6 py-3 text-base",
  };
  const typeClasses = {
    primary:
      "bg-[#0F7490] hover:bg-[#0F7490]/90 text-white focus:ring-[#0F7490]/50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5",
    secondary:
      "bg-[#C9AE6C] hover:bg-[#C9AE6C]/90 text-white focus:ring-[#C9AE6C]/50",
    default:
      "bg-white hover:bg-gray-50 text-[#202938] border border-gray-200 focus:ring-gray-200",
    text: "bg-transparent hover:bg-gray-100 text-[#202938] focus:ring-gray-200",
    danger: "bg-red-500 hover:bg-red-600 text-white focus:ring-red-200",
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${typeClasses[type]} ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
      ) : null}
      {children}
    </button>
  );
};

const Card = ({ children, className = "", title, extra, ...props }) => (
  <div
    className={`bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden ${className}`}
    {...props}
  >
    {title && (
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#202938]">{title}</h3>
        {extra && <div>{extra}</div>}
      </div>
    )}
    {children}
  </div>
);

const Input = ({
  placeholder,
  className = "",
  label,
  required = false,
  error,
  ...props
}) => (
  <div className="space-y-2">
    {label && (
      <label className="block text-sm font-medium text-[#202938]">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    )}
    <input
      className={`block w-full rounded-lg border ${
        error
          ? "border-red-300 focus:border-red-500 focus:ring-red-500"
          : "border-gray-200 focus:border-[#0F7490] focus:ring-[#0F7490]"
      } bg-white px-4 py-3 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 transition-colors ${className}`}
      placeholder={placeholder}
      {...props}
    />
    {error && (
      <div className="flex items-center space-x-1 text-red-500 text-xs">
        <AlertCircle className="w-3 h-3" />
        <span>{error}</span>
      </div>
    )}
  </div>
);

const TextArea = ({
  placeholder,
  className = "",
  label,
  required = false,
  rows = 4,
  ...props
}) => (
  <div className="space-y-2">
    {label && (
      <label className="block text-sm font-medium text-[#202938]">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    )}
    <textarea
      className={`block w-full rounded-lg border border-gray-200 focus:border-[#0F7490] focus:ring-[#0F7490] bg-white px-4 py-3 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 transition-colors resize-none ${className}`}
      placeholder={placeholder}
      rows={rows}
      {...props}
    />
  </div>
);

const CreateQuestion = () => {
  const [questionType, setQuestionType] = useState("mcq"); // "mcq", "trueFalse", or "essay"
  const [question, setQuestion] = useState("");
  const [modalAnswer, setModalAnswer] = useState("");
  const [options, setOptions] = useState([
    { text: "", explanation: "", isCorrect: false },
    { text: "", explanation: "", isCorrect: false },
  ]);
  const [trueFalseAnswer, setTrueFalseAnswer] = useState(null); // true, false, or null
  const [trueFalseExplanation, setTrueFalseExplanation] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [tags, setTags] = useState("");
  const [timeLimit, setTimeLimit] = useState("");
  const [points, setPoints] = useState("1");

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [lastSavedQuestion, setLastSavedQuestion] = useState(null);

  const stripHtml = (html) =>
    typeof html === "string"
      ? html
          .replace(/<[^>]*>/g, "")
          .replace(/\s+/g, " ")
          .trim()
      : "";

  // Image upload states
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Handle file selection
  const handleFileSelect = (file) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      message.error("You can only upload image files!");
      return false;
    }

    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
      message.error("Image must be smaller than 5MB!");
      return false;
    }

    // Store the file
    setSelectedFile(file);

    // Create preview URL
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
      setImageUrl(e.target.result); // For display purposes
    };
    reader.readAsDataURL(file);

    message.success("Image selected successfully!");
    return false; // Prevent default upload
  };

  // Handle image removal
  const handleRemoveImage = () => {
    setSelectedFile(null);
    setImageUrl(null);
    setImagePreview(null);
    message.info("Image removed");
  };

  const uploadProps = {
    name: "questionImage",
    listType: "picture-card",
    className: "avatar-uploader w-48 h-40",
    showUploadList: false,
    beforeUpload: handleFileSelect,
    accept: "image/*",
  };

  const addOption = () => {
    setOptions([...options, { text: "", explanation: "", isCorrect: false }]);
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      const newOptions = options.filter((_, i) => i !== index);
      setOptions(newOptions);
    }
  };

  const updateOption = (index, field, value) => {
    const newOptions = [...options];
    if (field === "isCorrect" && value) {
      // If marking this option as correct, mark all others as incorrect
      newOptions.forEach((option, i) => {
        option.isCorrect = i === index;
      });
    } else {
      newOptions[index][field] = value;
    }
    setOptions(newOptions);
  };

  const handleQuestionTypeChange = (type) => {
    setQuestionType(type);
    // Reset form when switching types
    if (type === "trueFalse") {
      setTrueFalseAnswer(null);
      setTrueFalseExplanation("");
    } else if (type === "essay") {
      setModalAnswer("");
    }

    // Reset options for MCQ
    if (type === "mcq") {
      setOptions([
        { text: "", explanation: "", isCorrect: false },
        { text: "", explanation: "", isCorrect: false },
      ]);
    }
  };

  // Handle True/False answer selection
  const handleTrueFalseAnswer = (answer) => {
    setTrueFalseAnswer(answer);
  };

  // Handle save question
  const handleSaveQuestion = () => {
    if (!isFormValid) {
      message.error("Please fill all required fields");
      return;
    }

    // Prepare question data
    const questionData = {
      id: Date.now(), // Simple ID generation
      question,
      type: questionType,
      difficulty,
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      image: imagePreview
        ? {
            file: selectedFile,
            preview: imagePreview,
            name: selectedFile?.name,
            size: selectedFile?.size,
          }
        : null,
      createdAt: new Date().toISOString(),
      // Type-specific data
      ...(questionType === "mcq"
        ? {
            options: options.filter((opt) => opt.text.trim()),
          }
        : {}),
      ...(questionType === "essay"
        ? {
            modalAnswer,
          }
        : {}),
      ...(questionType === "trueFalse"
        ? {
            correctAnswer: trueFalseAnswer,
            explanation: trueFalseExplanation,
          }
        : {}),
    };

    // Log the question data (in real app, you'd save to database/state management)
    console.log("Question saved locally:", questionData);

    // Store in localStorage for demo purposes
    const savedQuestions = JSON.parse(
      localStorage.getItem("questions") || "[]"
    );
    savedQuestions.push(questionData);
    localStorage.setItem("questions", JSON.stringify(savedQuestions));

    message.success("Question saved successfully!");
    setLastSavedQuestion(questionData);
    setIsSuccessModalOpen(true);
    resetForm();
  };

  const resetForm = () => {
    setQuestion("");
    setModalAnswer("");
    setOptions([
      { text: "", explanation: "", isCorrect: false },
      { text: "", explanation: "", isCorrect: false },
    ]);
    setTrueFalseAnswer(null);
    setTrueFalseExplanation("");
    setDifficulty("medium");
    setTags("");
    setSelectedFile(null);
    setImageUrl(null);
    setImagePreview(null);
  };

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

  // Mock params for demonstration
  const selectedSubjectAndUnitWithTopic = {
    subject: { name: "Mathematics" },
    unit: { name: "Algebra" },
    topic: { name: "Linear Equations" },
  };

  const breadcrumbs = [
    { label: "Home", href: "/", icon: BarChart3 },
    { label: "Subjects", href: "/subjects", icon: Book },
    { label: selectedSubjectAndUnitWithTopic?.subject?.name, href: "#" },
    { label: selectedSubjectAndUnitWithTopic?.unit?.name, href: "#" },
    { label: selectedSubjectAndUnitWithTopic?.topic?.name, href: "#" },
    { label: "Questions", href: "#" },
    { label: "Create New Question", href: "#", current: true },
  ];

  // Validation logic
  const isFormValid = useMemo(() => {
    const hasQuestion = question.trim() !== "";

    if (questionType === "mcq") {
      const hasOptions = options.every((opt) => opt.text.trim() !== "");
      const hasCorrectAnswer = options.some((opt) => opt.isCorrect);
      return hasQuestion && hasOptions && hasCorrectAnswer && difficulty;
    } else if (questionType === "trueFalse") {
      return hasQuestion && trueFalseAnswer !== null && difficulty;
    } else if (questionType === "essay") {
      return hasQuestion && modalAnswer.trim() !== "" && difficulty;
    }

    return false;
  }, [
    questionType,
    question,
    options,
    trueFalseAnswer,
    modalAnswer,
    difficulty,
  ]);

  return (
    <div className="min-h-screen bg-[#F9FAFC] p-6">
      <div className="max-w-7xl mx-auto">
        <BreadcrumbsShowcase items={breadcrumbs} variant="pill" />

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#202938] mb-2">
                Create New Question
              </h1>
              <p className="text-[#202938]/60 text-lg">
                Design questions for your students
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <div
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  questionType === "mcq"
                    ? "bg-[#8B5CF6]/10 text-[#8B5CF6]"
                    : questionType === "trueFalse"
                    ? "bg-[#0F7490]/10 text-[#0F7490]"
                    : "bg-[#C9AE6C]/10 text-[#C9AE6C]"
                }`}
              >
                {questionType === "mcq"
                  ? "Multiple Choice"
                  : questionType === "trueFalse"
                  ? "True/False"
                  : "Essay Question"}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Question Type Selector */}
            <Card title="Question Type" className="p-6">
              <div className="grid grid-cols-3 gap-4">
                <button
                  onClick={() => handleQuestionTypeChange("mcq")}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                    questionType === "mcq"
                      ? "border-[#0F7490] bg-[#0F7490]/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div>
                      <h3 className="font-medium text-[#202938]">
                        Multiple Choice
                      </h3>
                      <p className="text-sm text-[#202938]/60">
                        Create questions with multiple answer options
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleQuestionTypeChange("trueFalse")}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                    questionType === "trueFalse"
                      ? "border-[#0F7490] bg-[#0F7490]/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div>
                      <h3 className="font-medium text-[#202938]">True/False</h3>
                      <p className="text-sm text-[#202938]/60">
                        Create simple true or false questions
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleQuestionTypeChange("essay")}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                    questionType === "essay"
                      ? "border-[#0F7490] bg-[#0F7490]/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div>
                      <h3 className="font-medium text-[#202938]">Essay</h3>
                      <p className="text-sm text-[#202938]/60">
                        Create simple essay questions
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </Card>

            {/* Question Details */}
            <Card title="Question Details" className="p-6">
              <div className="flex flex-col gap-3">
                {/* Image Upload Section */}
                <div>
                  <label className="block text-sm font-medium text-[#202938] mb-3">
                    Question Image (Optional)
                  </label>

                  {imagePreview ? (
                    <div className="relative inline-block">
                      <div className="relative w-64 h-40 rounded-lg overflow-hidden border-2 border-gray-200">
                        <img
                          src={imagePreview}
                          alt="Question"
                          className="w-full h-full object-contain"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center">
                          <button
                            onClick={handleRemoveImage}
                            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-200"
                          >
                            <DeleteOutlined className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Replace Image Button */}
                      <Upload
                        {...uploadProps}
                        className="absolute -bottom-2 -right-2"
                      >
                        <Button
                          type="primary"
                          className=" text-white shadow-lg rounded-full w-8 h-8 p-0"
                          size="small"
                        >
                          <CameraOutlined className="w-4 h-4" />
                        </Button>
                      </Upload>
                    </div>
                  ) : (
                    <Upload className="w-full" {...uploadProps}>
                      <div className="w-48 h-40 rounded-lg transition-colors duration-200 flex flex-col items-center justify-center cursor-pointer ">
                        <CameraOutlined className="text-3xl text-gray-400 mb-2" />
                        <p className="text-sm text-gray-500 text-center">
                          Click to upload image
                        </p>
                        <p className="text-xs text-gray-400 text-center mt-1">
                          PNG, JPG, GIF up to 5MB
                        </p>
                      </div>
                    </Upload>
                  )}

                  {/* {selectedFile && (
                    <div className="mt-2 text-xs text-gray-500">
                      Selected: {selectedFile.name} (
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                    </div>
                  )} */}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="block text-sm font-medium text-[#202938] mb-2">
                    Question Text
                  </label>

                  <Jodit
                    content={question}
                    onChange={(e) => setQuestion(e)}
                    placeholder="Enter your question here..."
                  />
                </div>

                {questionType === "essay" && (
                  <div className="flex flex-col gap-4">
                    <label className="block text-sm font-medium text-[#202938] mb-2">
                      Model Answer
                    </label>
                    <Jodit
                      placeholder="Enter your model answer here..."
                      content={modalAnswer}
                      onChange={(e) => setModalAnswer(e)}
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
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

                <Input
                  label="Tags"
                  placeholder="Enter tags separated by commas (e.g., algebra, equations)"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                />
              </div>
            </Card>

            {/* Conditional Answer Section */}
            {questionType === "mcq" && (
              // MCQ Answer Options
              <Card
                title="Answer Options & Explanations"
                extra={
                  <Button
                    type="text"
                    onClick={addOption}
                    className="text-[#0F7490] hover:bg-[#0F7490]/10"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Option
                  </Button>
                }
                className="p-6"
              >
                <div className="space-y-6">
                  <p className="text-sm text-[#202938]/60 mb-4">
                    Enter answer options and mark the correct one. Add
                    explanations to help students understand.
                  </p>
                  {options.map((option, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                        option.isCorrect
                          ? "border-[#0F7490] bg-[#0F7490]/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-start space-x-3 mb-4">
                        {/* Radio Button */}
                        <div className="relative mt-3">
                          <input
                            type="radio"
                            checked={option.isCorrect}
                            onChange={() =>
                              updateOption(
                                index,
                                "isCorrect",
                                !option.isCorrect
                              )
                            }
                            className="sr-only"
                          />
                          <div
                            className={`w-5 h-5 rounded-full border-2 transition-all cursor-pointer ${
                              option.isCorrect
                                ? "border-[#0F7490] bg-[#0F7490]"
                                : "border-gray-300"
                            }`}
                            onClick={() =>
                              updateOption(index, "isCorrect", true)
                            }
                          >
                            {option.isCorrect && (
                              <div className="w-2 h-2 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                            )}
                          </div>
                        </div>

                        {/* Option Text */}
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-sm font-medium text-[#202938]">
                              Option {index + 1}
                            </span>
                            {option.isCorrect && (
                              <span className="bg-[#0F7490] text-white text-xs px-2 py-1 rounded-full">
                                Correct Answer
                              </span>
                            )}
                          </div>
                          <Jodit
                            placeholder={`Enter option ${index + 1}`}
                            content={option.text}
                            onChange={(e) => updateOption(index, "text", e)}
                          />
                        </div>

                        {/* Remove Button */}
                        {options.length > 2 && (
                          <Button
                            type="text"
                            onClick={() => removeOption(index)}
                            className="text-red-500 hover:bg-red-50 mt-8"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                        )}
                      </div>

                      {/* Explanation */}
                      <div className="ml-8">
                        <label className="block text-sm font-medium text-[#202938] mb-2">
                          Explanation for Option {index + 1}
                        </label>
                        <Jodit
                          placeholder="Explain why this answer is correct or incorrect (optional)"
                          content={option.explanation}
                          onChange={(e) =>
                            updateOption(index, "explanation", e)
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {questionType === "trueFalse" && (
              // True/False Answer Options
              <Card title="True/False Answer" className="p-6">
                <div className="flex flex-col gap-4">
                  <p className="text-sm text-[#202938]/60 mb-4">
                    Select the correct answer for this True/False question.
                  </p>

                  <div className="flex space-x-4">
                    <button
                      onClick={() => handleTrueFalseAnswer(true)}
                      className={`flex-1 p-4 rounded-lg border-2 transition-all duration-200 ${
                        trueFalseAnswer === true
                          ? "border-green-500 bg-green-50 text-green-700"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-lg font-semibold">True</div>
                        <div className="text-sm opacity-75">
                          This statement is correct
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => handleTrueFalseAnswer(false)}
                      className={`flex-1 p-4 rounded-lg border-2 transition-all duration-200 ${
                        trueFalseAnswer === false
                          ? "border-red-500 bg-red-50 text-red-700"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-lg font-semibold">False</div>
                        <div className="text-sm opacity-75">
                          This statement is incorrect
                        </div>
                      </div>
                    </button>
                  </div>

                  <Jodit
                    placeholder="Explain why this answer is correct (optional)"
                    content={trueFalseExplanation}
                    onChange={(e) => setTrueFalseExplanation(e)}
                  />
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6 sticky top-0">
            {/* Quick Actions */}
            <Card title="Quick Actions" className="p-6">
              <div className="space-y-3">
                <Button type="default" className="w-full justify-start">
                  <Eye className="w-4 h-4 mr-2" />
                  Preview Question
                </Button>
                <Button type="secondary" className="w-full justify-start">
                  <Settings className="w-4 h-4 mr-2" />
                  Advanced Settings
                </Button>
              </div>
            </Card>

            {/* Question Stats */}
            <Card title="Question Info" className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#202938]/60">Type</span>
                  <span className="font-medium text-[#202938]">
                    {questionType === "mcq"
                      ? "Multiple Choice"
                      : questionType === "essay"
                      ? "Essay"
                      : "True/False"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#202938]/60">Has Image</span>
                  <span
                    className={`font-medium ${
                      imagePreview ? "text-green-600" : "text-gray-400"
                    }`}
                  >
                    {imagePreview ? "Yes" : "No"}
                  </span>
                </div>

                {questionType === "mcq" && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#202938]/60">Options</span>
                      <span className="font-medium text-[#202938]">
                        {options.length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#202938]/60">
                        Correct Answer
                      </span>
                      <span className="font-medium text-[#0F7490]">
                        {options.findIndex((opt) => opt.isCorrect) !== -1
                          ? `Option ${
                              options.findIndex((opt) => opt.isCorrect) + 1
                            }`
                          : "None Selected"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#202938]/60">
                        With Explanations
                      </span>
                      <span className="font-medium text-[#8B5CF6]">
                        {options.filter((opt) => opt.explanation.trim()).length}
                      </span>
                    </div>
                  </>
                )}

                {questionType === "trueFalse" && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#202938]/60">
                      Correct Answer
                    </span>
                    <span
                      className={`font-medium ${
                        trueFalseAnswer === true
                          ? "text-green-600"
                          : trueFalseAnswer === false
                          ? "text-red-600"
                          : "text-gray-400"
                      }`}
                    >
                      {trueFalseAnswer === null
                        ? "None Selected"
                        : trueFalseAnswer
                        ? "True"
                        : "False"}
                    </span>
                  </div>
                )}

                {questionType === "essay" && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#202938]/60">
                      Model Answer
                    </span>
                    <span className="font-medium text-[#0F7490]">
                      {modalAnswer.trim().length > 0
                        ? `${modalAnswer.trim().length} chars`
                        : "None"}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#202938]/60">Characters</span>
                  <span className="font-medium text-[#202938]">
                    {question.length}
                  </span>
                </div>
              </div>
            </Card>

            {/* Form Status */}
            <Card className="p-6">
              <div className="text-center">
                <div
                  className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${
                    isFormValid ? "bg-green-100" : "bg-gray-100"
                  }`}
                >
                  {isFormValid ? (
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  ) : (
                    <AlertCircle className="w-8 h-8 text-gray-400" />
                  )}
                </div>
                <p
                  className={`text-sm font-medium ${
                    isFormValid ? "text-green-600" : "text-gray-500"
                  }`}
                >
                  {isFormValid ? "Ready to Save" : "Fill Required Fields"}
                </p>
                <p className="text-xs text-[#202938]/50 mt-1">
                  {isFormValid
                    ? "All required fields completed"
                    : questionType === "mcq"
                    ? "Need question, options, and correct answer"
                    : questionType === "trueFalse"
                    ? "Need question and correct answer"
                    : "Need question and model answer"}
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex items-center justify-between bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center space-x-4">
            <Button type="text" onClick={resetForm}>
              Cancel
            </Button>
            <Button type="default">Save as Draft</Button>
          </div>
          <Button
            type="primary"
            size="large"
            disabled={!isFormValid}
            onClick={handleSaveQuestion}
          >
            <div className="flex items-center gap-2">
              <Save className="w-4 h-4 " />
              Save Question
            </div>
          </Button>
        </div>
      </div>

      <Modal
        open={isSuccessModalOpen}
        onCancel={() => setIsSuccessModalOpen(false)}
        footer={null}
        centered
        width={640}
        rootClassName="review-modal"
      >
        <div className="text-center p-2">
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-[#0F7490] to-[#8B5CF6] flex items-center justify-center text-white shadow-lg animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <h3 className="text-2xl font-bold text-[#202938] mt-4">
            Congratulations! 🎉
          </h3>
          <p className="text-[#202938]/70 mt-2">
            Your question has been saved and sent for review by an
            admin/reviewer. You’ll be notified once it’s approved.
          </p>

          <div className="mt-6 flex items-center justify-end gap-3">
            <Button type="text" onClick={() => setIsSuccessModalOpen(false)}>
              Close
            </Button>
            <Button
              type="primary"
              onClick={() => {
                setIsSuccessModalOpen(false);
                // form is already reset; you’re ready to create another
              }}
            >
              Create Another
            </Button>
          </div>
        </div>
      </Modal>
      <style jsx global>{``}</style>
    </div>
  );
};

export default CreateQuestion;
