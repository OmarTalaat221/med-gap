"use client";

import React, { useState } from "react";
import {
  Plus,
  Eye,
  Edit3,
  Trash2,
  Search,
  Filter,
  Download,
  Calendar,
  BookOpen,
  Users,
  Clock,
  FileText,
  BarChart3,
  Settings,
  Star,
  CheckCircle,
  AlertCircle,
  PauseCircle,
  ClockIcon,
  User,
  Bell,
  X,
  AlertTriangle,
} from "lucide-react";
import TeacherExamsPage from "../../../components/gpt-exams";
import BreadcrumbsShowcase from "../../../components/ui/BreadCrumbs";
import Link from "next/link";

const ExamsPage = () => {
  const [searchText, setSearchText] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedExam  , setSelectedExam] = useState(null)
  const [deleteExamModal , setDeleteExamModal]= useState(false)

  const colors = {
    primary: "#0F7490",
    secondary: "#C9AE6C",
    accent: "#8B5CF6",
    background: "#F9FAFC",
    text: "#202938",
  };



  const exams = [
    {
      id: 1,
      title: "Algebra Midterm",
      subject: "Math",
      questions: 15,
      date: "2025-07-28",
      status: "Published",
      duration: 90,
      students: 32,
      avgScore: 78,
      difficulty: "Medium",
    },
    {
      id: 2,
      title: "Physics Quiz",
      subject: "Physics",
      questions: 10,
      date: "2025-07-20",
      status: "Draft",
      duration: 45,
      students: 0,
      avgScore: null,
      difficulty: "Hard",
    },
    {
      id: 3,
      title: "Chemistry Final",
      subject: "Chemistry",
      questions: 25,
      date: "2025-08-15",
      status: "Scheduled",
      duration: 120,
      students: 28,
      avgScore: null,
      difficulty: "Hard",
    },
    {
      id: 4,
      title: "Biology Lab Test",
      subject: "Biology",
      questions: 12,
      date: "2025-07-25",
      status: "Published",
      duration: 60,
      students: 25,
      avgScore: 82,
      difficulty: "Easy",
    },
    {
      id: 5,
      title: "History Essay",
      subject: "History",
      questions: 3,
      date: "2025-08-01",
      status: "Draft",
      duration: 90,
      students: 0,
      avgScore: null,
      difficulty: "Medium",
    },
  ];

  const subjects = [
    "all",
    "Math",
    "Physics",
    "Chemistry",
    "Biology",
    "History",
  ];
  const statuses = ["all", "Published", "Draft", "Scheduled"];

  const getStatusColor = (status) => {
    switch (status) {
      case "Published":
        return "text-green-600 bg-green-50 border-green-200";
      case "Draft":
        return "text-orange-600 bg-orange-50 border-orange-200";
      case "Scheduled":
        return "text-blue-600 bg-blue-50 border-blue-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Published":
        return <CheckCircle className="w-3 h-3" />;
      case "Draft":
        return <PauseCircle className="w-3 h-3" />;
      case "Scheduled":
        return <Clock className="w-3 h-3" />;
      default:
        return <AlertCircle className="w-3 h-3" />;
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "text-green-600";
      case "Medium":
        return "text-yellow-600";
      case "Hard":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const filteredExams = exams.filter((exam) => {
    const matchesSearch =
      exam.title.toLowerCase().includes(searchText.toLowerCase()) ||
      exam.subject.toLowerCase().includes(searchText.toLowerCase());
    const matchesSubject =
      selectedSubject === "all" || exam.subject === selectedSubject;
    const matchesStatus =
      selectedStatus === "all" || exam.status === selectedStatus;
    return matchesSearch && matchesSubject && matchesStatus;
  });

  const stats = [
    {
      title: "Total Exams",
      value: exams.length,
      icon: FileText,
      color: colors.primary,
      bgColor: `${colors.primary}10`,
    },
    {
      title: "Published",
      value: exams.filter((e) => e.status === "Published").length,
      icon: CheckCircle,
      color: "#10B981",
      bgColor: "#10B98110",
    },
    {
      title: "Total Students",
      value: exams.reduce((sum, exam) => sum + exam.students, 0),
      icon: Users,
      color: colors.accent,
      bgColor: `${colors.accent}10`,
    },
    {
      title: "Avg Score",
      value:
        Math.round(
          exams
            .filter((e) => e.avgScore)
            .reduce((sum, exam, _, arr) => sum + exam.avgScore / arr.length, 0)
        ) + "%",
      icon: BarChart3,
      color: colors.secondary,
      bgColor: `${colors.secondary}10`,
    },
  ];




  const breadcrumbs = [
    { label: "Home", href: "/", icon: BarChart3 },
    {
      label: "Exams",
      href: "/exams",
      icon: FileText,
      current: true,
    },
  ];

  return (
    <>
      <div
        className="min-h-screen p-6"
        style={{ backgroundColor: colors.background }}
      >
        <div className="max-w-7xl mx-auto">
          <BreadcrumbsShowcase items={breadcrumbs} variant="pill" />

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1
                  className="text-3xl font-bold mb-2 flex items-center space-x-3"
                  style={{ color: colors.text }}
                >
                  <div
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: `${colors.primary}20` }}
                  >
                    <FileText
                      className="w-8 h-8"
                      style={{ color: colors.primary }}
                    />
                  </div>
                  <span>My Exams</span>
                </h1>
                <p className="text-gray-600">
                  Manage and monitor your examinations
                </p>
              </div>
              <Link href={"exams/new"} passHref>
                <button
                  className="flex items-center space-x-2 px-6 py-3 rounded-xl text-white font-medium transition-all duration-300 hover:scale-105 shadow-lg"
                  style={{ backgroundColor: colors.primary }}
                >
                  <Plus className="w-5 h-5" />
                  <span>Create New Exam</span>
                </button>
              </Link>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">
                      {stat.title}
                    </p>
                    <p
                      className="text-2xl font-bold mt-1"
                      style={{ color: stat.color }}
                    >
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: stat.bgColor }}
                  >
                    <stat.icon
                      className="w-6 h-6"
                      style={{ color: stat.color }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search exams..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none transition-all duration-300"
                  style={{ focusBorderColor: colors.primary }}
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                />
              </div>

              {/* Filters */}
              <div className="flex space-x-4">
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none transition-all duration-300"
                  style={{ focusBorderColor: colors.primary }}
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                >
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject === "all" ? "All Subjects" : subject}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none transition-all duration-300"
                  style={{ focusBorderColor: colors.primary }}
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status === "all" ? "All Status" : status}
                    </option>
                  ))}
                </select>

                <button
                  className="flex items-center space-x-2 px-4 py-2 border-2 rounded-lg transition-all duration-300 hover:scale-105"
                  style={{
                    borderColor: colors.secondary,
                    color: colors.secondary,
                  }}
                >
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
              </div>
            </div>
          </div>

          {/* Exams Table */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead style={{ backgroundColor: `${colors.primary}08` }}>
                  <tr>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold"
                      style={{ color: colors.text }}
                    >
                      <div className="flex items-center space-x-2">
                        <BookOpen className="w-4 h-4" />
                        <span>Title</span>
                      </div>
                    </th>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold"
                      style={{ color: colors.text }}
                    >
                      Subject
                    </th>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold"
                      style={{ color: colors.text }}
                    >
                      Questions
                    </th>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold"
                      style={{ color: colors.text }}
                    >
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>Date</span>
                      </div>
                    </th>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold"
                      style={{ color: colors.text }}
                    >
                      Duration
                    </th>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold"
                      style={{ color: colors.text }}
                    >
                      Status
                    </th>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold"
                      style={{ color: colors.text }}
                    >
                      Students
                    </th>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold"
                      style={{ color: colors.text }}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredExams.map((exam, index) => (
                    <tr
                      key={exam.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
                    >
                      <td className="px-6 py-4">
                        <div>
                          <div
                            className="font-semibold"
                            style={{ color: colors.text }}
                          >
                            {exam.title}
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <span
                              className={`text-xs font-medium ${getDifficultyColor(
                                exam.difficulty
                              )}`}
                            >
                              {exam.difficulty}
                            </span>
                            {exam.avgScore && (
                              <span className="text-xs text-gray-500">
                                Avg: {exam.avgScore}%
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
                          style={{
                            backgroundColor: `${colors.accent}15`,
                            color: colors.accent,
                          }}
                        >
                          {exam.subject}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4 text-gray-400" />
                          <span
                            className="font-medium"
                            style={{ color: colors.text }}
                          >
                            {exam.questions}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-gray-600">{exam.date}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600">
                            {exam.duration}m
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                            exam.status
                          )}`}
                        >
                          {getStatusIcon(exam.status)}
                          <span>{exam.status}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span
                            className="font-medium"
                            style={{ color: colors.text }}
                          >
                            {exam.students}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <Link
                            href={`/exams/${exam.id}/details`}
                            className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
                            style={{
                              backgroundColor: `${colors.primary}15`,
                              color: colors.primary,
                            }}
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
                            style={{
                              backgroundColor: `${colors.secondary}15`,
                              color: colors.secondary,
                            }}
                            title="Edit Exam"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={()=>{
                              setDeleteExamModal(true)
                              setSelectedExam(exam)
                            }}
                            className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-all duration-200 hover:scale-110"
                            title="Delete Exam"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {filteredExams.length === 0 && (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No exams found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}

            {/* Pagination */}
            {filteredExams.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Showing {filteredExams.length} of {exams.length} exams
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    className="px-3 py-1 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors duration-200"
                    disabled
                  >
                    Previous
                  </button>
                  <button
                    className="px-3 py-1 text-white rounded-lg transition-colors duration-200"
                    style={{ backgroundColor: colors.primary }}
                  >
                    1
                  </button>
                  <button className="px-3 py-1 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors duration-200">
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Modal
        isOpen={deleteExamModal}
        onClose={() => setDeleteExamModal(false)}
        title="Delete Exam"
        size="sm"
      >
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-red-900">Are you sure?</h4>
                <p className="text-sm text-red-700">
                  This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">
                Exam to be deleted:
              </p>
              <p className="font-medium text-[#202938]">
                {selectedExam?.title}
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={()=>null}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete Exam
              </button>
            </div>
          </div>
      </Modal>
    </>
  );
};

export default ExamsPage;

const Modal = ({ isOpen, onClose, title, children, size = "md" }) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-4xl",
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div
        className={`bg-white rounded-xl shadow-xl ${sizeClasses[size]} w-full max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-[#202938]">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};
