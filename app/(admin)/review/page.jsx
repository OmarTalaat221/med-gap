"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Edit3,
  Trash2,
  Settings,
  BookOpen,
  Users,
  FileText,
  Calendar,
  MoreVertical,
  Eye,
  Copy,
  Download,
  Upload,
  Grid,
  List,
  SortAsc,
  SortDesc,
  Book,
  BarChart3,
  HelpCircle,
  Tag,
  Clock,
  X,
  CheckCircle,
  XCircle,
  AlertCircle,
  User,
  Check,
} from "lucide-react";
import EssayPrev from "../../../components/Previews/Essay.preview";

// Mock Preview Components (simplified for demo)
const MCQPrev = ({ question }) => (
  <div className="space-y-4">
    <h4 className="text-lg font-semibold text-[#202938]">
      {question.question}
    </h4>
    <div className="space-y-2">
      {question.options?.map((option, index) => (
        <div
          key={index}
          className={`p-3 rounded-lg border ${
            option === question.correctAnswer
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-gray-50 border-gray-200"
          }`}
        >
          <span className="font-medium">
            {String.fromCharCode(65 + index)}. {option}
          </span>
          {option === question.correctAnswer && (
            <CheckCircle className="w-4 h-4 inline ml-2" />
          )}
        </div>
      ))}
    </div>
  </div>
);

const TrueFalsePrev = ({ question }) => (
  <div className="space-y-4">
    <h4 className="text-lg font-semibold text-[#202938]">
      {question.question}
    </h4>
    <div className="flex space-x-4">
      <div
        className={`p-3 rounded-lg border flex-1 text-center ${
          question.correctAnswer === "True"
            ? "bg-green-50 border-green-200 text-green-800"
            : "bg-gray-50 border-gray-200"
        }`}
      >
        <span className="font-medium">True</span>
        {question.correctAnswer === "True" && (
          <CheckCircle className="w-4 h-4 inline ml-2" />
        )}
      </div>
      <div
        className={`p-3 rounded-lg border flex-1 text-center ${
          question.correctAnswer === "False"
            ? "bg-green-50 border-green-200 text-green-800"
            : "bg-gray-50 border-gray-200"
        }`}
      >
        <span className="font-medium">False</span>
        {question.correctAnswer === "False" && (
          <CheckCircle className="w-4 h-4 inline ml-2" />
        )}
      </div>
    </div>
  </div>
);

// Mock data with status and reviewer
const questions = [
  {
    id: 1,
    question: "What is 2 + 2?",
    type: "MCQ",
    subject: "Math",
    difficulty: "Easy",
    createdAt: "2024-08-01",
    lastModified: "2024-08-01",
    usageCount: 15,
    tags: ["Basic", "Addition"],
    options: ["2", "3", "4", "5"],
    correctAnswer: "4",
    status: "accepted",
    reviewer: "Dr. Smith",
    reviewedAt: "2024-08-02",
    reviewNotes: "Good basic math question, approved for use.",
  },
  {
    id: 2,
    question: "The Earth is flat.",
    type: "True/False",
    subject: "Science",
    difficulty: "Easy",
    createdAt: "2024-07-28",
    lastModified: "2024-07-30",
    usageCount: 8,
    tags: ["Geography", "Facts"],
    correctAnswer: "False",
    status: "pending",
    reviewer: null,
    reviewedAt: null,
    reviewNotes: null,
  },
  {
    id: 3,
    question: "Explain the causes of World War II.",
    type: "Essay",
    subject: "History",
    difficulty: "Hard",
    createdAt: "2024-07-25",
    lastModified: "2024-07-26",
    usageCount: 12,
    tags: ["World War", "Analysis"],
    sampleAnswer:
      "The causes of World War II were complex and multifaceted, including the Treaty of Versailles, economic depression, rise of totalitarian regimes, and failure of the League of Nations...",
    status: "accepted",
    reviewer: "Prof. Johnson",
    reviewedAt: "2024-07-27",
    reviewNotes: "Excellent essay question with comprehensive sample answer.",
  },
  {
    id: 4,
    question: "Calculate the derivative of x² + 3x - 5",
    type: "MCQ",
    subject: "Math",
    difficulty: "Medium",
    createdAt: "2024-07-22",
    lastModified: "2024-07-23",
    usageCount: 22,
    tags: ["Calculus", "Derivatives"],
    options: ["2x + 3", "x² + 3", "2x + 3x", "x + 3"],
    correctAnswer: "2x + 3",
    status: "pending",
    reviewer: null,
    reviewedAt: null,
    reviewNotes: null,
  },
  {
    id: 5,
    question: "Define photosynthesis and its importance.",
    type: "Essay",
    subject: "Biology",
    difficulty: "Medium",
    createdAt: "2024-07-20",
    lastModified: "2024-07-21",
    usageCount: 18,
    tags: ["Biology", "Plants", "Process"],
    sampleAnswer:
      "Photosynthesis is the process by which plants convert light energy into chemical energy...",
    status: "accepted",
    reviewer: "Dr. Wilson",
    reviewedAt: "2024-07-22",
    reviewNotes:
      "Well-structured biology question, suitable for medium difficulty level.",
  },
  {
    id: 6,
    question: "Water boils at 100°C at sea level.",
    type: "True/False",
    subject: "Chemistry",
    difficulty: "Easy",
    createdAt: "2024-07-18",
    lastModified: "2024-07-19",
    usageCount: 25,
    tags: ["Chemistry", "Properties"],
    correctAnswer: "True",
    status: "pending",
    reviewer: null,
    reviewedAt: null,
    reviewNotes: null,
  },
];

// Modal Component
const Modal = ({ open, onClose, children, title, className = "" }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" onClick={onClose}></div>
      <div
        className={`relative bg-white rounded-xl shadow-xl max-h-[90vh] overflow-y-auto ${className}`}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          {title && (
            <h3 className="text-lg font-semibold text-[#202938]">{title}</h3>
          )}
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

// Mock Table Component
const Table = ({
  columns,
  dataSource,
  rowKey,
  pagination,
  className = "",
  ...props
}) => {
  const [sortedData, setSortedData] = useState(dataSource);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const handleSort = (field) => {
    let order = "asc";
    if (sortField === field && sortOrder === "asc") {
      order = "desc";
    }

    const sorted = [...sortedData].sort((a, b) => {
      if (order === "asc") {
        return a[field] > b[field] ? 1 : -1;
      } else {
        return a[field] < b[field] ? 1 : -1;
      }
    });

    setSortedData(sorted);
    setSortField(field);
    setSortOrder(order);
  };

  return (
    <div
      className={`bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden ${className}`}
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className={`px-6 py-4 text-left text-sm font-semibold text-[#202938] ${
                    column.sorter
                      ? "cursor-pointer hover:bg-gray-100 transition-colors"
                      : ""
                  }`}
                  onClick={() => column.sorter && handleSort(column.dataIndex)}
                >
                  <div className="flex items-center space-x-2">
                    <span>{column.title}</span>
                    {column.sorter && (
                      <div className="flex flex-col">
                        <SortAsc
                          className={`w-3 h-3 ${
                            sortField === column.dataIndex &&
                            sortOrder === "asc"
                              ? "text-[#0F7490]"
                              : "text-gray-400"
                          }`}
                        />
                        <SortDesc
                          className={`w-3 h-3 -mt-1 ${
                            sortField === column.dataIndex &&
                            sortOrder === "desc"
                              ? "text-[#0F7490]"
                              : "text-gray-400"
                          }`}
                        />
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sortedData.map((record, index) => (
              <tr
                key={record[rowKey] || index}
                className="hover:bg-gray-50 transition-colors"
              >
                {columns.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-6 py-4 text-sm text-[#202938]"
                  >
                    {column.render
                      ? column.render(record[column.dataIndex], record)
                      : record[column.dataIndex]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pagination && (
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-sm text-[#202938]/60">
            Showing {dataSource.length} of {dataSource.length} questions
          </span>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 text-sm border border-gray-200 rounded hover:bg-gray-50 transition-colors">
              Previous
            </button>
            <button className="px-3 py-1 text-sm bg-[#0F7490] text-white rounded hover:bg-[#0F7490]/90 transition-colors">
              1
            </button>
            <button className="px-3 py-1 text-sm border border-gray-200 rounded hover:bg-gray-50 transition-colors">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Other components
const Button = ({
  children,
  type = "default",
  size = "default",
  className = "",
  onClick,
  disabled = false,
  icon,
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
    accent:
      "bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white focus:ring-[#8B5CF6]/50",
    success: "bg-green-500 hover:bg-green-600 text-white focus:ring-green-200",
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
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

const Card = ({ children, className = "", title, extra, ...props }) => (
  <div
    className={`bg-white rounded-xl border border-gray-100 shadow-sm ${className}`}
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

const Input = ({ placeholder, prefix, className = "", ...props }) => (
  <div className="relative">
    {prefix && (
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        {prefix}
      </div>
    )}
    <input
      className={`block w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm placeholder-gray-500 focus:border-[#0F7490] focus:outline-none focus:ring-1 focus:ring-[#0F7490] ${
        prefix ? "pl-10" : ""
      } ${className}`}
      placeholder={placeholder}
      {...props}
    />
  </div>
);

const Badge = ({ children, color = "default", className = "" }) => {
  const colorClasses = {
    default: "bg-gray-100 text-gray-800",
    blue: "bg-[#0F7490]/10 text-[#0F7490]",
    gold: "bg-[#C9AE6C]/10 text-[#C9AE6C]",
    purple: "bg-[#8B5CF6]/10 text-[#8B5CF6]",
    green: "bg-green-100 text-green-800",
    red: "bg-red-100 text-red-800",
    orange: "bg-orange-100 text-orange-800",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses[color]} ${className}`}
    >
      {children}
    </span>
  );
};

// Question Card Component
const QuestionCard = ({ question, onPreview, onAccept, onReject }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "green";
      case "Medium":
        return "orange";
      case "Hard":
        return "red";
      default:
        return "default";
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "MCQ":
        return "blue";
      case "True/False":
        return "purple";
      case "Essay":
        return "gold";
      default:
        return "default";
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "accepted":
        return (
          <Badge color="green" className="flex items-center space-x-1">
            <CheckCircle className="w-3 h-3" />
            <span>Accepted</span>
          </Badge>
        );
      case "pending":
        return (
          <Badge color="orange" className="flex items-center space-x-1">
            <AlertCircle className="w-3 h-3" />
            <span>Pending</span>
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <div className="p-6 flex flex-col justify-between h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Badge color={getTypeColor(question.type)}>{question.type}</Badge>
              <Badge color={getDifficultyColor(question.difficulty)}>
                {question.difficulty}
              </Badge>
              {getStatusBadge(question.status)}
            </div>
            <h3 className="text-lg font-semibold text-[#202938] mb-2 line-clamp-2">
              {question.question}
            </h3>
            <p className="text-sm text-[#202938]/60 mb-3">
              Subject: {question.subject}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xs text-[#202938]/60 mb-4">
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>Used {question.usageCount} times</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-3 h-3" />
            <span>{question.lastModified}</span>
          </div>
        </div>

        {question.reviewer && (
          <div className="flex items-center space-x-2 text-xs text-[#202938]/60 mb-4">
            <User className="w-3 h-3" />
            <span>Reviewed by {question.reviewer}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-1 mb-4">
          {question.tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 rounded-md bg-gray-100 text-xs text-gray-700"
            >
              <Tag className="w-3 h-3 mr-1" />
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100 ">
          <Button
            type="primary"
            size="small"
            onClick={() => onPreview(question)}
            icon={<Eye className="w-4 h-4" />}
          >
            Preview
          </Button>

          <Button
            type="primary"
            size="small"
            icon={<Edit3 className="w-4 h-4" />}
          >
            Edit
          </Button>
        </div>

        {question.status === "pending" && (
          <div className="flex items-center justify-between pt-4  ">
            <>
              <Button
                type="success"
                size="small"
                onClick={() => onAccept(question.id)}
                icon={<CheckCircle className="w-4 h-4" />}
              >
                Accept
              </Button>
              <Button
                type="danger"
                size="small"
                onClick={() => onReject(question.id)}
                icon={<XCircle className="w-4 h-4" />}
              >
                Reject
              </Button>
            </>
          </div>
        )}
      </div>
    </Card>
  );
};

// Breadcrumbs Component
const BreadcrumbsShowcase = ({ items, variant = "default" }) => (
  <div className="flex items-center space-x-2 mb-6">
    {items.map((item, index) => (
      <div key={index} className="flex items-center space-x-2">
        {index > 0 && <span className="text-gray-400">/</span>}
        <div
          className={`flex items-center space-x-1 ${
            variant === "pill" ? "px-3 py-1 rounded-full bg-gray-100" : ""
          }`}
        >
          {item.icon && <item.icon className="w-4 h-4 text-gray-500" />}
          <span
            className={`text-sm ${
              item.current ? "text-[#0F7490] font-medium" : "text-gray-600"
            }`}
          >
            {item.label}
          </span>
        </div>
      </div>
    ))}
  </div>
);

const QuestionsPage = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [previewModal, setPreviewModal] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [questionsData, setQuestionsData] = useState(questions);

  const handlePreview = (question) => {
    setSelectedQuestion(question);
    setPreviewModal(true);
  };

  const handleAccept = (questionId) => {
    setQuestionsData((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...q,
              status: "accepted",
              reviewer: "Current User",
              reviewedAt: new Date().toISOString().split("T")[0],
              reviewNotes: "Question approved for use.",
            }
          : q
      )
    );
  };

  const handleReject = (questionId) => {
    setQuestionsData((prev) => prev.filter((q) => q.id !== questionId));
    // setQuestionsData((prev) =>
    //   prev.map((q) =>
    //     q.id === questionId
    //       ? {
    //           ...q,
    //           status: "rejected",
    //           reviewer: "Current User",
    //           reviewedAt: new Date().toISOString().split("T")[0],
    //           reviewNotes: "Question rejected and requires revision.",
    //         }
    //       : q
    //   )
    // );
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "green";
      case "Medium":
        return "orange";
      case "Hard":
        return "red";
      default:
        return "default";
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "MCQ":
        return "blue";
      case "True/False":
        return "purple";
      case "Essay":
        return "gold";
      default:
        return "default";
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "accepted":
        return (
          <Badge color="green" className="flex items-center space-x-1">
            <CheckCircle className="w-3 h-3" />
            <span>Accepted</span>
          </Badge>
        );
      case "pending":
        return (
          <Badge color="orange" className="flex items-center space-x-1">
            <AlertCircle className="w-3 h-3" />
            <span>Pending</span>
          </Badge>
        );
      case "rejected":
        return (
          <Badge color="red" className="flex items-center space-x-1">
            <XCircle className="w-3 h-3" />
            <span>Rejected</span>
          </Badge>
        );
      default:
        return null;
    }
  };

  const columns = [
    {
      title: "Question",
      dataIndex: "question",
      key: "question",
      sorter: true,
      render: (text, record) => (
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#0F7490] to-[#8B5CF6] rounded-lg flex items-center justify-center text-white font-bold text-sm">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div className="max-w-md">
            <div className="font-semibold text-[#202938] line-clamp-2">
              {text}
            </div>
            <div className="text-xs text-[#202938]/60">ID: {record.id}</div>
          </div>
        </div>
      ),
    },
    {
      title: "Type & Subject",
      key: "typeSubject",
      render: (_, record) => (
        <div className="space-y-2">
          <Badge color={getTypeColor(record.type)}>{record.type}</Badge>
          <div className="text-sm text-[#202938]/80">{record.subject}</div>
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      sorter: true,
      render: (status, record) => (
        <div className="space-y-1">
          {getStatusBadge(status)}
          {record.reviewer && (
            <div className="text-xs text-[#202938]/60 flex items-center space-x-1">
              <User className="w-3 h-3" />
              <span>{record.reviewer}</span>
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Difficulty",
      dataIndex: "difficulty",
      key: "difficulty",
      sorter: true,
      render: (difficulty) => (
        <Badge color={getDifficultyColor(difficulty)}>{difficulty}</Badge>
      ),
    },
    // {
    //   title: "Usage & Stats",
    //   key: "stats",
    //   render: (_, record) => (
    //     <div className="space-y-1">
    //       <div className="flex items-center space-x-1 text-xs text-[#202938]/60">
    //         <Eye className="w-3 h-3" />
    //         <span>{record.usageCount} times used</span>
    //       </div>
    //       <div className="flex items-center space-x-1 text-xs text-[#202938]/60">
    //         <Tag className="w-3 h-3" />
    //         <span>{record.tags.length} tags</span>
    //       </div>
    //     </div>
    //   ),
    // },
    {
      title: "Last Modified",
      dataIndex: "lastModified",
      key: "lastModified",
      sorter: true,
      render: (date) => (
        <div className="flex items-center space-x-1 text-sm text-[#202938]/60">
          <Calendar className="w-3 h-3" />
          <span>{date}</span>
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <div className="flex items-center space-x-2">
          <Button
            type="primary"
            size="small"
            onClick={() => handlePreview(record)}
            icon={<Eye className="w-4 h-4" />}
          >
            Preview
          </Button>
          {record.status === "pending" && (
            <div className="flex space-x-1">
              <Button
                type="success"
                size="small"
                onClick={() => handleAccept(record.id)}
                icon={<Check className="w-3 h-3" />}
              ></Button>
              <Button
                type="danger"
                size="small"
                onClick={() => handleReject(record.id)}
                icon={<X className="w-3 h-3" />}
              ></Button>
            </div>
          )}
        </div>
      ),
    },
  ];

  const totalUsage = questionsData.reduce((sum, q) => sum + q.usageCount, 0);
  const totalTags = questionsData.reduce((sum, q) => sum + q.tags.length, 0);
  const pendingCount = questionsData.filter(
    (q) => q.status === "pending"
  ).length;
  const acceptedCount = questionsData.filter(
    (q) => q.status === "accepted"
  ).length;

  const breadcrumbs = [
    { label: "Home", href: "/", icon: BarChart3 },
    { label: "Questions", href: "/questions", icon: HelpCircle, current: true },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFC] p-6">
      <div className="max-w-7xl mx-auto">
        <BreadcrumbsShowcase items={breadcrumbs} variant="pill" />

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-[#202938] mb-2">
                Questions Management
              </h1>
              <p className="text-[#202938]/60 text-lg">
                Create, organize and manage your question bank
              </p>
            </div>
            <Button type="primary" icon={<Plus className="w-4 h-4" />}>
              Add Question
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#0F7490]/10 rounded-xl flex items-center justify-center">
                  <HelpCircle className="w-6 h-6 text-[#0F7490]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#202938]">
                    {questionsData.length}
                  </p>
                  <p className="text-sm text-[#202938]/60">Total Questions</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#202938]">
                    {acceptedCount}
                  </p>
                  <p className="text-sm text-[#202938]/60">Accepted</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#202938]">
                    {pendingCount}
                  </p>
                  <p className="text-sm text-[#202938]/60">Pending Review</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#C9AE6C]/10 rounded-xl flex items-center justify-center">
                  <Eye className="w-6 h-6 text-[#C9AE6C]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#202938]">
                    {totalUsage}
                  </p>
                  <p className="text-sm text-[#202938]/60">Total Usage</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 flex-1">
                <div className="flex-1 max-w-md">
                  <Input
                    placeholder="Search questions..."
                    prefix={<Search className="w-4 h-4 text-gray-400" />}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button type="default" icon={<Filter className="w-4 h-4" />}>
                  Filters
                </Button>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <Button
                  type={viewMode === "table" ? "primary" : "default"}
                  size="small"
                  onClick={() => setViewMode("table")}
                  icon={<List className="w-4 h-4" />}
                >
                  Table
                </Button>
                <Button
                  type={viewMode === "grid" ? "primary" : "default"}
                  size="small"
                  onClick={() => setViewMode("grid")}
                  icon={<Grid className="w-4 h-4" />}
                >
                  Grid
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Content */}
        {viewMode === "table" ? (
          <Table
            columns={columns}
            dataSource={questionsData}
            rowKey="id"
            pagination={{ pageSize: 10 }}
            className="shadow-sm"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {questionsData.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                onPreview={handlePreview}
                onAccept={handleAccept}
                onReject={handleReject}
              />
            ))}
          </div>
        )}

        {/* Preview Modal */}
        {selectedQuestion && (
          <Modal
            open={previewModal}
            onClose={() => setPreviewModal(false)}
            title={`${selectedQuestion.type} Question Preview`}
            className="max-w-[90vw] w-[700px]"
            width={600}
          >
            <div className="space-y-6">
              {/* Question Meta Info */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Badge color={getTypeColor(selectedQuestion.type)}>
                      {selectedQuestion.type}
                    </Badge>
                    <Badge
                      color={getDifficultyColor(selectedQuestion.difficulty)}
                    >
                      {selectedQuestion.difficulty}
                    </Badge>
                    {getStatusBadge(selectedQuestion.status)}
                  </div>
                  <div className="text-sm text-[#202938]/60">
                    Subject:{" "}
                    <span className="font-medium text-[#202938]">
                      {selectedQuestion.subject}
                    </span>
                  </div>
                </div>
                <div className="text-sm text-[#202938]/60">
                  Used {selectedQuestion.usageCount} times
                </div>
              </div>

              {/* Question Content - Only show if accepted or pending */}
              {(selectedQuestion.status === "accepted" ||
                selectedQuestion.status === "pending") && (
                <>
                  {selectedQuestion.type === "MCQ" && (
                    <MCQPrev question={selectedQuestion} />
                  )}
                  {selectedQuestion.type === "True/False" && (
                    <TrueFalsePrev question={selectedQuestion} />
                  )}
                  {selectedQuestion.type === "Essay" && (
                    <EssayPrev question={selectedQuestion} />
                  )}
                </>
              )}

              {/* Rejected Question Notice */}
              {selectedQuestion.status === "rejected" && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center space-x-2 text-red-800 mb-2">
                    <XCircle className="w-5 h-5" />
                    <span className="font-semibold">Question Rejected</span>
                  </div>
                  <p className="text-red-700 text-sm">
                    This question has been rejected and is not available for
                    use. It requires revision before it can be accepted.
                  </p>
                </div>
              )}

              {/* Review Information */}
              {selectedQuestion.reviewer && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center space-x-2 text-blue-800 mb-2">
                    <User className="w-5 h-5" />
                    <span className="font-semibold">Review Information</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-700">Reviewer:</span>
                      <span className="font-medium text-blue-900">
                        {selectedQuestion.reviewer}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-700">Review Date:</span>
                      <span className="font-medium text-blue-900">
                        {selectedQuestion.reviewedAt}
                      </span>
                    </div>
                    {selectedQuestion.reviewNotes && (
                      <div className="mt-2">
                        <span className="text-blue-700 block mb-1">Notes:</span>
                        <p className="text-blue-800 italic">
                          {selectedQuestion.reviewNotes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Question Tags */}
              <div className="pt-4 border-t border-gray-200">
                <h5 className="font-medium text-[#202938] mb-2">Tags:</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedQuestion.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Question Dates */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 text-sm">
                <div className="flex items-center space-x-2 text-[#202938]/60">
                  <Calendar className="w-4 h-4" />
                  <span>Created: {selectedQuestion.createdAt}</span>
                </div>
                <div className="flex items-center space-x-2 text-[#202938]/60">
                  <Clock className="w-4 h-4" />
                  <span>Modified: {selectedQuestion.lastModified}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                {/* Review Actions - Only for pending questions */}
                {selectedQuestion.status === "pending" && (
                  <div className="flex items-center space-x-3">
                    <Button
                      type="success"
                      icon={<CheckCircle className="w-4 h-4" />}
                      onClick={() => {
                        handleAccept(selectedQuestion.id);
                        setPreviewModal(false);
                      }}
                    >
                      Accept Question
                    </Button>
                    <Button
                      type="danger"
                      icon={<XCircle className="w-4 h-4" />}
                      onClick={() => {
                        handleReject(selectedQuestion.id);
                        setPreviewModal(false);
                      }}
                    >
                      Reject Question
                    </Button>
                  </div>
                )}

                {/* Regular Actions */}
                <div className="flex items-center space-x-3 ml-auto">
                  <Button type="default" icon={<Edit3 className="w-4 h-4" />}>
                    Edit Question
                  </Button>
                  <Button type="danger" icon={<Trash2 className="w-4 h-4" />}>
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
};

export default QuestionsPage;
