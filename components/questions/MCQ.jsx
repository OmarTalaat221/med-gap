import React, { useMemo, useState } from "react";
import BreadcrumbsShowcase from "../ui/BreadCrumbs";
import { BarChart3, Book } from "lucide-react";
import { useParams } from "next/navigation";
import { subjects } from "../../data/subjects";
import { CameraOutlined } from "@ant-design/icons";
import CreateQuestion from "../../drafts/McqAndEndpoint";
import { Upload } from "antd";
import Jodit from "@/components/Jodit/Jodit";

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

const ArrowLeft = () => (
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
      d="M10 19l-7-7m0 0l7-7m-7 7h18"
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
      d="m9 12l2 2 4-4"
    />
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
export const Button = ({
  children,
  type = "default",
  size = "default",
  className = "",
  onClick,
  disabled = false,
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
      disabled={disabled}
      {...props}
    >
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

const Select = ({
  placeholder,
  options = [],
  className = "",
  label,
  required = false,
  ...props
}) => (
  <div className="space-y-2">
    {label && (
      <label className="block text-sm font-medium text-[#202938]">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    )}
    <select
      className={`block w-full rounded-lg border border-gray-200 focus:border-[#0F7490] focus:ring-[#0F7490] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-1 transition-colors ${className}`}
      {...props}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

const CreateMCQQuestion = () => {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState([
    { text: "", explanation: "", isCorrect: false },
    { text: "", explanation: "", isCorrect: false },
  ]);
  const [subject, setSubject] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [tags, setTags] = useState("");
  const [timeLimit, setTimeLimit] = useState("");
  const [points, setPoints] = useState("1");

  const uploadProps = {
    name: "avatar",
    listType: "picture-card",
    className: "avatar-uploader",
    showUploadList: false,
    beforeUpload: () => false,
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

  const colors = {
    primary: "#0F7490",
    secondary: "#C9AE6C",
    accent: "#8B5CF6",
    background: "#F9FAFC",
    text: "#202938",
  };

  const subjectOptions = [
    { value: "math", label: "Mathematics" },
    { value: "science", label: "Science" },
    { value: "history", label: "History" },
    { value: "english", label: "English" },
    { value: "physics", label: "Physics" },
    { value: "chemistry", label: "Chemistry" },
  ];

  const isFormValid =
    question.trim() &&
    options.every((opt) => opt.text.trim()) &&
    options.some((opt) => opt.isCorrect) &&
    subject &&
    difficulty;

  const difficultyOptions = [
    { value: "easy", label: "Easy", color: "from-green-400 to-green-500" },
    {
      value: "medium",
      label: "Medium",
      color: "from-yellow-400 to-yellow-500",
    },
    { value: "hard", label: "Hard", color: "from-red-400 to-red-500" },
  ];

  const { id, unitId, topicId } = useParams();

  const selectedSubjectAndUnitWithTopic = useMemo(() => {
    const subject = subjects.find((subject) => subject.code === id);
    const unit = subject?.units.find((unit) => unit.name == unitId);
    const topic = unit?.topics.find(
      (topic) => topic.name == decodeURIComponent(topicId)
    );
    return { subject, unit, topic };
  }, [id, unitId, topicId]);

  const breadcrumbs = [
    { label: "Home", href: "/", icon: BarChart3 },
    { label: "Subjects", href: "/subjects", icon: Book },
    { label: selectedSubjectAndUnitWithTopic?.subject?.name, href: "#" },
    { label: selectedSubjectAndUnitWithTopic?.unit?.name, href: "#" },
    { label: selectedSubjectAndUnitWithTopic?.topic?.name, href: "#" },
    { label: "Questions", href: "#" },
    { label: "Create New Question", href: "#", current: true },
  ];

  return (
    <>
      <CreateQuestion />
      <div className="min-h-screen bg-[#F9FAFC] p-6">
        <div className="max-w-7xl mx-auto">
          <BreadcrumbsShowcase items={breadcrumbs} variant="pill" />

          {/* Header */}
          <div className="mb-8">
            {/* <div className="flex items-center space-x-4 mb-4">
            <Button
              type="text"
              className="text-[#0F7490] hover:bg-[#0F7490]/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Question Bank
            </Button>
          </div> */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-[#202938] mb-2">
                  Create New Question (MCQ)
                </h1>
                <p className="text-[#202938]/60 text-lg">
                  Design multiple choice questions for your students
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-[#8B5CF6]/10 text-[#8B5CF6] px-3 py-1 rounded-full text-sm font-medium">
                  Multiple Choice
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Question Details */}
              <Card title="Question Details" className="p-6">
                <div className="space-y-6 flex flex-col gap-3">
                  <Upload {...uploadProps}>
                    <Button
                      type="primary"
                      shape="circle"
                      icon={<CameraOutlined />}
                      className="absolute -bottom-2 -right-2 bg-[#C9AE6C] border-[#C9AE6C] hover:bg-[#B59A5C]"
                      size="small"
                    />
                  </Upload>

                  <Jodit
                    content={question}
                    onChange={(e) => setQuestion(e)}
                    placeholder="Enter your question here..."
                  />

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

              {/* Answer Options with Explanations */}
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
                          <Input
                            placeholder={`Enter option ${index + 1}`}
                            value={option.text}
                            onChange={(e) =>
                              updateOption(index, "text", e.target.value)
                            }
                            className="w-full"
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

              {/* Additional Settings (comment out if not needed) */}
              {/* <Card title="Additional Settings" className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Time Limit (minutes)"
                  placeholder="Optional"
                  type="number"
                  value={timeLimit}
                  onChange={(e) => setTimeLimit(e.target.value)}
                />
                <Input
                  label="Points"
                  placeholder="1"
                  type="number"
                  value={points}
                  onChange={(e) => setPoints(e.target.value)}
                />
              </div>
            </Card> */}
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
                      Characters
                    </span>
                    <span className="font-medium text-[#202938]">
                      {question.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#202938]/60">
                      Estimated Time
                    </span>
                    <span className="font-medium text-[#202938]">
                      {timeLimit || "2"} min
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
                      : "Need question, options, and correct answer"}
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex items-center justify-between bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-4">
              <Button type="text">Cancel</Button>
              <Button type="default">Save as Draft</Button>
            </div>
            <Button type="primary" size="large" disabled={!isFormValid}>
              <Save className="w-4 h-4 mr-2" />
              Save Question
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateMCQQuestion;
