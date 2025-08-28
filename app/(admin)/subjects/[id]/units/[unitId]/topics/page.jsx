"use client";

import React, { useMemo, useState } from "react";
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
  ChevronRight,
  Book,
  Home,
  ChartArea,
  BarChart3,
} from "lucide-react";
import { subjects } from "./../../../../../../../data/subjects";
import SubjectCard from "./../../../../../../../components/ui/Cards/SubjectCard";
import { useParams } from "next/navigation";
import UnitCard from "../../../../../../../components/ui/Cards/UnitCard";
import TopicCard from "../../../../../../../components/ui/Cards/TopicCard";
import BreadcrumbsShowcase from "./../../../../../../../components/ui/BreadCrumbs";
import AddTopicForm from "../../../../../../../components/Topics/AddNewTopic.modal";

// Mock Ant Design Table Component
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
            Showing {dataSource.length} of {dataSource.length} subjects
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
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses[color]} ${className}`}
    >
      {children}
    </span>
  );
};

const Topics = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const { id, unitId } = useParams();
  const [addTopicModal, setAddTopicModal] = useState(false);
  const selectedSubjectAndUnit = useMemo(() => {
    const subject = subjects.find(
      (subject) => subject.code == decodeURIComponent(id)
    );
    const unit = subject?.units.find(
      (unit) => unit.name == decodeURIComponent(unitId)
    );

    console.log("unitId", decodeURIComponent(unitId));
    return { subject, unit };
  }, [id, unitId]);

  console.log("selectedSubjectAndUnit", selectedSubjectAndUnit);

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

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "blue";
      case "draft":
        return "purple";
      case "archived":
        return "default";
      default:
        return "default";
    }
  };

  const columns = [
    {
      title: "Units",
      dataIndex: "name",
      key: "name",
      sorter: true,
      render: (text, record) => (
        <div className="flex items-center space-x-3">
          <div>
            <div className="font-semibold text-[#202938]">{text}</div>
          </div>
        </div>
      ),
    },
    {
      title: "Topics",
      dataIndex: "topics",
      key: "topics",
      sorter: true,
      render: (topics, record) => (
        <div className="flex items-center space-x-3">
          <p className="text-lg font-bold text-[#0F7490]">{topics?.length}</p>
        </div>
      ),
    },
    {
      title: "Students",
      dataIndex: "students",
      key: "students",
      sorter: true,
      render: (std, record) => (
        <div className="flex items-center space-x-3">
          <p className="text-lg font-bold text-[#C9AE6C]">{std}</p>
        </div>
      ),
    },
    {
      title: "Questions",
      dataIndex: "questions",
      key: "questions",
      sorter: true,
      render: (ques, record) => (
        <div className="flex items-center space-x-3">
          <p className="text-lg font-bold text-[#8B5CF6]">{ques}</p>
        </div>
      ),
    },
  ];

  const totalStudents = subjects.reduce(
    (sum, subject) => sum + subject.students,
    0
  );
  const totalQuestions = subjects.reduce(
    (sum, subject) => sum + subject.questions,
    0
  );
  const activeSubjects = subjects.filter((s) => s.status === "active").length;

  const breadcrumbs = [
    { label: "Home", href: "/", icon: BarChart3 },
    { label: "Subjects", href: "/subjects", icon: Book },
    { label: selectedSubjectAndUnit?.subject?.name, href: "#" },
    { label: selectedSubjectAndUnit?.unit?.name, href: "#", current: true },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFC] p-6">
      <div className="max-w-7xl mx-auto">
        <BreadcrumbsShowcase items={breadcrumbs} variant="pill" />

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="">
              <h1 className="text-4xl font-bold text-[#202938] mb-2">
                Unit: {selectedSubjectAndUnit?.unit?.name}
              </h1>
              <p className="text-[#202938]/60 text-lg">
                Organize and manage your teaching subjects
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <Button
                onClick={() => setAddTopicModal(true)}
                type="primary"
                size="large"
                icon={<Plus className="w-5 h-5" />}
              >
                Add New Topic
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#0F7490]/10 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-[#0F7490]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#202938]">
                    {selectedSubjectAndUnit?.unit?.topics?.length}
                  </p>
                  <p className="text-sm text-[#202938]/60">Total Topics</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#C9AE6C]/10 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#C9AE6C]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#202938]">
                    {totalStudents}
                  </p>
                  <p className="text-sm text-[#202938]/60">Total Students</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#8B5CF6]/10 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-[#8B5CF6]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#202938]">
                    {totalQuestions}
                  </p>
                  <p className="text-sm text-[#202938]/60">Total Questions</p>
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
                    placeholder="Search subjects..."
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
            dataSource={selectedSubjectAndUnit?.unit?.topics}
            rowKey="id"
            pagination={{ pageSize: 10 }}
            className="shadow-sm"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedSubjectAndUnit?.unit?.topics?.map((topic, index) => (
              <TopicCard topic={topic} key={index} />
            ))}
          </div>
        )}
      </div>

      <AddTopicForm
        open={addTopicModal}
        onCancel={() => setAddTopicModal(false)}
        defaultUnitId={selectedSubjectAndUnit?.unit?.id}
      />
    </div>
  );
};

export default Topics;
