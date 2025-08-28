"use client";

import React, { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Filter,
  BookOpen,
  Edit3,
  Trash2,
  Eye,
  Copy,
  MoreVertical,
  Tag,
  Clock,
  User,
  BarChart3,
  Book,
  Currency,
} from "lucide-react";
import TeacherQuestionsPage from "../../../../../../../../../components/gpt-questions";
import BreadcrumbsShowcase from "../../../../../../../../../components/ui/BreadCrumbs";
import { subjects } from "../../../../../../../../../data/subjects";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Modal } from "antd";
import MCQPrev from "../../../../../../../../../components/Previews/MCQ.preview";
import EssayPrev from "../../../../../../../../../components/Previews/Essay.preview";
import TrueFalsePrev from "../../../../../../../../../components/Previews/T-F.preview";

// Mock Ant Design components since we don't have access to the actual library
const Button = ({
  children,
  type = "default",
  size = "default",
  className = "",
  onClick,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  const sizeClasses = {
    small: "px-3 py-1.5 text-sm",
    default: "px-4 py-2 text-sm",
    large: "px-6 py-3 text-base",
  };
  const typeClasses = {
    primary:
      "bg-[#0F7490] hover:bg-[#0F7490]/90 text-white focus:ring-[#0F7490]/50",
    default:
      "bg-white hover:bg-gray-50 text-[#202938] border border-gray-200 focus:ring-gray-200",
    danger: "bg-red-500 hover:bg-red-600 text-white focus:ring-red-200",
    text: "bg-transparent hover:bg-gray-100 text-[#202938] focus:ring-gray-200",
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${typeClasses[type]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className = "", ...props }) => (
  <div
    className={`bg-white rounded-xl border border-gray-100 shadow-sm ${className}`}
    {...props}
  >
    {children}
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
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses[color]} ${className}`}
    >
      {children}
    </span>
  );
};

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

const Select = ({ placeholder, options = [], className = "", ...props }) => (
  <select
    className={`block w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-[#0F7490] focus:outline-none focus:ring-1 focus:ring-[#0F7490] ${className}`}
    {...props}
  >
    <option value="">{placeholder}</option>
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
);

const TopicQuestions = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [prevModal, setPrevModal] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const { id, unitId, topicId } = useParams();

  const selectedSubjectAndUnitWithTopic = useMemo(() => {
    const subject = subjects.find((subject) => subject.code === id);
    const unit = subject?.units.find(
      (unit) => unit.name == decodeURIComponent(unitId)
    );
    const topic = unit?.topics.find(
      (topic) => topic.name == decodeURIComponent(topicId)
    );
    return { subject, unit, topic };
  }, [id, unitId, topicId]);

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
    },
  ];

  const getTypeColor = (type) => {
    switch (type) {
      case "MCQ":
        return "blue";
      case "True/False":
        return "gold";
      case "Essay":
        return "purple";
      default:
        return "default";
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "green";
      case "Medium":
        return "gold";
      case "Hard":
        return "red";
      default:
        return "default";
    }
  };

  const subjectOptions = [
    { value: "math", label: "Math" },
    { value: "science", label: "Science" },
    { value: "history", label: "History" },
    { value: "english", label: "English" },
  ];

  const typeOptions = [
    { value: "mcq", label: "MCQ" },
    { value: "truefalse", label: "True/False" },
    { value: "essay", label: "Essay" },
    { value: "fillblanks", label: "Fill in the Blanks" },
  ];

  const breadcrumbs = [
    { label: "Home", href: "/", icon: BarChart3 },
    { label: "Subjects", href: "/subjects", icon: Book },
    { label: selectedSubjectAndUnitWithTopic?.subject?.name, href: "#" },
    { label: selectedSubjectAndUnitWithTopic?.unit?.name, href: "#" },
    { label: selectedSubjectAndUnitWithTopic?.topic?.name, href: "#" },
    { label: "Questions", href: "#", current: true },
  ];

  console.log(
    "selectedSubjectAndUnitWithTopic",
    selectedSubjectAndUnitWithTopic
  );

  return (
    <>
      <div className="min-h-screen bg-[#F9FAFC] p-6">
        <div className="max-w-7xl mx-auto">
          <BreadcrumbsShowcase items={breadcrumbs} variant="pill" />

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-[#202938] mb-2">
                  {selectedSubjectAndUnitWithTopic?.topic?.name} : Question Bank
                </h1>
                <p className="text-[#202938]/60 text-lg">
                  Manage and organize your teaching questions
                </p>
              </div>
              <div className="flex  space-x-4">
                <div className="flex items-center space-x-2 bg-white rounded-lg px-4 py-2 border border-gray-200">
                  <BookOpen className="w-5 h-5 text-[#0F7490]" />
                  <span className="text-sm font-medium text-[#202938]">
                    {questions.length} Questions
                  </span>
                </div>
                <Link href={"questions/new"}>
                  <Button
                    type="primary"
                    size="large"
                    className="shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Question
                  </Button>
                </Link>
              </div>
            </div>

            {/* Search and Filters */}
            <Card className="p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <Input
                    placeholder="Search questions..."
                    prefix={<Search className="w-4 h-4 text-gray-400" />}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select
                  placeholder="Filter by Subject"
                  options={subjectOptions}
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                />
                <Select
                  placeholder="Filter by Type"
                  options={typeOptions}
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                />
              </div>
            </Card>
          </div>

          {/* Questions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {questions.map((question) => (
              <Card
                key={question.id}
                className="p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group"
              >
                {/* Question Header */}
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Badge color={getTypeColor(question.type)}>
                      {question.type}
                    </Badge>
                    <Badge color={getDifficultyColor(question.difficulty)}>
                      {question.difficulty}
                    </Badge>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Button type="text" size="small">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Question Content */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-[#202938] mb-2 line-clamp-2">
                    {question.question}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-[#202938]/60">
                    <div className="flex items-center space-x-1">
                      <Tag className="w-4 h-4" />
                      <span>{question.subject}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{question.usageCount} uses</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {question.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-[#8B5CF6]/10 text-[#8B5CF6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Question Meta */}
                <div className="flex items-center justify-between text-xs text-[#202938]/50 mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>Modified {question.lastModified}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="w-3 h-3" />
                    <span>Created {question.createdAt}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-2">
                    <Button
                      type="text"
                      size="small"
                      className="text-[#0F7490] hover:bg-[#0F7490]/10"
                      onClick={() => {
                        setPrevModal(true);
                        setSelectedQuestion(question);
                      }}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Preview
                    </Button>
                    <Button
                      type="text"
                      size="small"
                      className="text-[#C9AE6C] hover:bg-[#C9AE6C]/10"
                    >
                      <Copy className="w-4 h-4 mr-1" />
                      Duplicate
                    </Button>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button
                      type="text"
                      size="small"
                      className="text-[#8B5CF6] hover:bg-[#8B5CF6]/10"
                    >
                      <Edit3 className="w-4 h-4" />
                    </Button>
                    <Button
                      type="text"
                      size="small"
                      className="text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Pagination or Load More */}
          <div className="mt-8 text-center">
            <Button
              type="default"
              size="large"
              className="bg-white border-2 border-[#0F7490]/20 text-[#0F7490] hover:bg-[#0F7490]/5"
            >
              Load More Questions
            </Button>
          </div>
        </div>
      </div>
      {selectedQuestion?.type == "MCQ" ? (
        <Modal
          footer={null}
          open={prevModal}
          className="!w-[40%]"
          onCancel={() => setPrevModal(!prevModal)}
        >
          <MCQPrev />
        </Modal>
      ) : selectedQuestion?.type == "Essay" ? (
        <Modal
          footer={null}
          open={prevModal}
          className="!w-[40%]"
          onCancel={() => setPrevModal(!prevModal)}
        >
          <EssayPrev />
        </Modal>
      ) : selectedQuestion?.type == "True/False" ? (
        <Modal
          footer={null}
          open={prevModal}
          className="!w-[40%]"
          onCancel={() => setPrevModal(!prevModal)}
          title="True/False Question Preview"
        >
          <TrueFalsePrev question={selectedQuestion} />
        </Modal>
      ) : null}
    </>
  );
};

export default TopicQuestions;
