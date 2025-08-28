"use client";

import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Input,
  Select,
  Space,
  Tag,
  Modal,
  message,
  Tooltip,
  Card,
  Statistic,
  Row,
  Col,
  Avatar,
  Badge,
  Typography,
  Divider,
  Progress,
  List,
} from "antd";
import {
  SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  BookOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  StopOutlined,
  LockOutlined,
  UnlockOutlined,
  IdcardOutlined,
  HomeOutlined,
  StarOutlined,
} from "@ant-design/icons";
import { GraduationCap } from "lucide-react";

const { Text, Title } = Typography;
const { Search } = Input;
const { Option } = Select;

const StudentsManagement = () => {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Salma Ali",
      email: "salma@example.com",
      phone: "+20 100 111 2222",
      enrolledAt: "2024-10-01",
      status: "active",
      grade: "12th Grade",
      subjects: ["Math", "Physics", "Chemistry"],
      gpa: 3.8,
      address: "Cairo, Egypt",
      parentName: "Ahmed Ali",
      parentPhone: "+20 100 111 3333",
      dateOfBirth: "2006-03-15",
      studentId: "STU001",
      avatar: null,
    },
    {
      id: 2,
      name: "Mahmoud Zaki",
      email: "mahmoud@example.com",
      phone: "+20 101 222 3333",
      enrolledAt: "2024-08-12",
      status: "blocked",
      grade: "11th Grade",
      subjects: ["Biology", "Chemistry", "English"],
      gpa: 3.2,
      address: "Alexandria, Egypt",
      parentName: "Omar Zaki",
      parentPhone: "+20 101 222 4444",
      dateOfBirth: "2007-07-22",
      studentId: "STU002",
      avatar: null,
    },
    {
      id: 3,
      name: "Lina Gamal",
      email: "lina@example.com",
      phone: "+20 102 333 4444",
      enrolledAt: "2025-01-15",
      status: "active",
      grade: "10th Grade",
      subjects: ["Math", "English", "History"],
      gpa: 3.9,
      address: "Giza, Egypt",
      parentName: "Youssef Gamal",
      parentPhone: "+20 102 333 5555",
      dateOfBirth: "2008-12-10",
      studentId: "STU003",
      avatar: null,
    },
    {
      id: 4,
      name: "Hassan Ahmed",
      email: "hassan@example.com",
      phone: "+20 103 444 5555",
      enrolledAt: "2024-05-20",
      status: "active",
      grade: "12th Grade",
      subjects: ["Physics", "Math", "Computer Science"],
      gpa: 3.7,
      address: "Tanta, Egypt",
      parentName: "Mohamed Ahmed",
      parentPhone: "+20 103 444 6666",
      dateOfBirth: "2006-01-28",
      studentId: "STU004",
      avatar: null,
    },
    {
      id: 5,
      name: "Nour Hassan",
      email: "nour@example.com",
      phone: "+20 104 555 6666",
      enrolledAt: "2024-03-08",
      status: "inactive",
      grade: "11th Grade",
      subjects: ["Biology", "Chemistry", "Math"],
      gpa: 3.5,
      address: "Mansoura, Egypt",
      parentName: "Ali Hassan",
      parentPhone: "+20 104 555 7777",
      dateOfBirth: "2007-09-14",
      studentId: "STU005",
      avatar: null,
    },
  ]);

  const [filteredStudents, setFilteredStudents] = useState(students);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedGrade, setSelectedGrade] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let filtered = students;

    if (selectedStatus !== "all") {
      filtered = filtered.filter(
        (student) => student.status === selectedStatus
      );
    }

    if (selectedGrade !== "all") {
      filtered = filtered.filter((student) => student.grade === selectedGrade);
    }

    if (searchText) {
      filtered = filtered.filter(
        (student) =>
          student.name.toLowerCase().includes(searchText.toLowerCase()) ||
          student.email.toLowerCase().includes(searchText.toLowerCase()) ||
          student.studentId.toLowerCase().includes(searchText.toLowerCase()) ||
          student.grade.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    setFilteredStudents(filtered);
  }, [students, selectedStatus, selectedGrade, searchText]);

  const handleStatusChange = (studentId, newStatus) => {
    setLoading(true);
    setTimeout(() => {
      setStudents((prevStudents) =>
        prevStudents.map((student) =>
          student.id === studentId ? { ...student, status: newStatus } : student
        )
      );
      const action = newStatus === "blocked" ? "blocked" : "unblocked";
      message.success(`Student ${action} successfully!`);
      setLoading(false);
    }, 500);
  };

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setViewModalVisible(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "green";
      case "blocked":
        return "red";
      case "inactive":
        return "orange";
      default:
        return "default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "active":
        return <CheckCircleOutlined />;
      case "blocked":
        return <StopOutlined />;
      case "inactive":
        return <ClockCircleOutlined />;
      default:
        return null;
    }
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case "12th Grade":
        return "#8B5CF6";
      case "11th Grade":
        return "#0F7490";
      case "10th Grade":
        return "#C9AE6C";
      default:
        return "#64748b";
    }
  };

  const getGPAColor = (gpa) => {
    if (gpa >= 3.7) return "#10b981";
    if (gpa >= 3.0) return "#f59e0b";
    return "#ef4444";
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const columns = [
    {
      title: "Student",
      dataIndex: "name",
      key: "name",
      render: (name, record) => (
        <div className="flex items-center space-x-3">
          <Avatar
            size={48}
            className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold"
          >
            {getInitials(name)}
          </Avatar>
          <div>
            <Text strong className="text-gray-900">
              {name}
            </Text>
            <div className="text-sm text-gray-500 flex items-center mt-1">
              <IdcardOutlined className="mr-1 text-xs" />
              {record.studentId}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Contact",
      dataIndex: "email",
      key: "email",
      render: (email, record) => (
        <div>
          <div className="text-sm text-blue-600 flex items-center mb-1">
            <MailOutlined className="mr-1 text-xs" />
            {email}
          </div>
          <div className="text-sm text-gray-500 flex items-center">
            <PhoneOutlined className="mr-1 text-xs" />
            {record.phone}
          </div>
        </div>
      ),
    },
    {
      title: "Grade & GPA",
      key: "academic",
      render: (_, record) => (
        <div>
          <Tag
            className="mb-2 px-3 py-1 text-xs font-medium border-0"
            style={{
              backgroundColor: getGradeColor(record.grade),
              color: "white",
            }}
          >
            {record.grade}
          </Tag>
          <div className="flex items-center">
            <StarOutlined className="mr-1 text-yellow-500" />
            <span style={{ color: getGPAColor(record.gpa), fontWeight: "600" }}>
              {record.gpa} GPA
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Badge
          status={getStatusColor(status)}
          text={
            <span className="capitalize font-medium">
              {getStatusIcon(status)} {status}
            </span>
          }
        />
      ),
    },
    {
      title: "Enrolled",
      dataIndex: "enrolledAt",
      key: "enrolledAt",
      render: (date) => (
        <div className="flex items-center text-gray-700">
          <CalendarOutlined className="mr-2 text-blue-500" />
          {new Date(date).toLocaleDateString()}
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View Details">
            <Button
              type="primary"
              icon={<EyeOutlined />}
              size="small"
              className="bg-purple-600 hover:bg-purple-700 border-purple-600"
              onClick={() => handleViewStudent(record)}
            />
          </Tooltip>
          {record.status !== "blocked" ? (
            <Button
              danger
              size="small"
              icon={<LockOutlined />}
              loading={loading}
              onClick={() => handleStatusChange(record.id, "blocked")}
            >
              Block
            </Button>
          ) : (
            <Button
              type="primary"
              size="small"
              icon={<UnlockOutlined />}
              className="bg-green-600 hover:bg-green-700 border-green-600"
              loading={loading}
              onClick={() => handleStatusChange(record.id, "active")}
            >
              Unblock
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const stats = {
    total: students.length,
    active: students.filter((s) => s.status === "active").length,
    blocked: students.filter((s) => s.status === "blocked").length,
    inactive: students.filter((s) => s.status === "inactive").length,
  };

  const grades = ["10th Grade", "11th Grade", "12th Grade"];

  const studentStatCards = [
    {
      title: "Total Students",
      valueKey: "total",
      prefix: <UserOutlined className="text-cyan-600" />,
      valueStyle: { color: "#202938" },
    },
    {
      title: "Active",
      valueKey: "active",
      prefix: <CheckCircleOutlined className="text-green-500" />,
      valueStyle: { color: "#10b981" },
    },
    {
      title: "Blocked",
      valueKey: "blocked",
      prefix: <StopOutlined className="text-red-500" />,
      valueStyle: { color: "#ef4444" },
    },
    {
      title: "Inactive",
      valueKey: "inactive",
      prefix: <ClockCircleOutlined className="text-yellow-500" />,
      valueStyle: { color: "#f59e0b" },
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}

      <div className="bg-gradient-to-r from-accent rounded-md shadow-2xl to-cyan-600 !text-white relative">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-teal-200 rounded-full blur-lg opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-orange-200 rounded-full blur-lg opacity-30 animate-bounce delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-blue-200 rounded-full blur-lg opacity-25 animate-ping delay-2000"></div>
          <div className="absolute top-20 right-1/3 w-8 h-8 bg-purple-200 rounded-full blur-lg opacity-30 animate-pulse delay-500"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
          <Title level={1} className="!text-white mb-2">
            Manage Students
          </Title>
          <Text className="text-white text-lg">
            Manage student profiles, enrollment status, and academic progress
          </Text>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistics Cards */}
        <Row gutter={[24, 24]} className="mb-8">
          {studentStatCards.map((c) => (
            <Col key={c.valueKey} xs={24} sm={12} lg={6}>
              <Card className="text-center relative border-1 border-primary/30 hover:shadow-lg transition-shadow duration-300">
                 <div className="absolute inset-0">
                  <div className="absolute top-10 left-10 w-20 h-20 bg-teal-200 rounded-full blur-lg opacity-20 animate-pulse"></div>
                  <div className="absolute top-40 right-20 w-16 h-16 bg-orange-200 rounded-full blur-lg opacity-30 animate-bounce delay-1000"></div>
                  <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-blue-200 rounded-full blur-lg opacity-25 animate-ping delay-2000"></div>
                  <div className="absolute top-20 right-1/3 w-8 h-8 bg-purple-200 rounded-full blur-lg opacity-30 animate-pulse delay-500"></div>
                </div>
                <Statistic
                  title={
                    <span className="text-gray-600 font-medium">{c.title}</span>
                  }
                  value={stats[c.valueKey]}
                  valueStyle={{
                    fontSize: "2rem",
                    fontWeight: "bold",
                    ...c.valueStyle,
                  }}
                  prefix={c.prefix}
                />
              </Card>
            </Col>
          ))}
        </Row>

        {/* Filters Section */}
        <Card className="mb-6 bg-gradient-to-r from-gray-50 to-blue-50 border-0 shadow-sm">
          <div className="flex flex-wrap items-center gap-4">
            <Search
              placeholder="Search by name, email, student ID, or grade..."
              allowClear
              className="flex-1 min-w-64"
              size="large"
              prefix={<SearchOutlined className="text-gray-400" />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <Select
              value={selectedStatus}
              onChange={setSelectedStatus}
              size="large"
              className="min-w-40"
            >
              <Option value="all">All Status</Option>
              <Option value="active">
                <CheckCircleOutlined className="mr-2" />
                Active
              </Option>
              <Option value="blocked">
                <StopOutlined className="mr-2" />
                Blocked
              </Option>
              <Option value="inactive">
                <ClockCircleOutlined className="mr-2" />
                Inactive
              </Option>
            </Select>
            <Select
              value={selectedGrade}
              onChange={setSelectedGrade}
              size="large"
              className="min-w-40"
            >
              <Option value="all">All Grades</Option>
              {grades.map((grade) => (
                <Option key={grade} value={grade}>
                  <GraduationCap className="mr-2" />
                  {grade}
                </Option>
              ))}
            </Select>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              size="large"
              className="bg-cyan-600 hover:bg-cyan-700 border-cyan-600"
            >
              Add Student
            </Button>
          </div>
        </Card>

        {/* Table */}
        <Card className="shadow-lg border-0">
          <Table
            columns={columns}
            dataSource={filteredStudents}
            rowKey="id"
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => (
                <span className="text-gray-600">
                  Showing {range[0]}-{range[1]} of {total} students
                </span>
              ),
            }}
            scroll={{ x: 800 }}
            className="custom-table"
          />
        </Card>

        {/* View Student Modal */}
        <Modal
          title={
            <div className="text-xl font-semibold text-gray-800">
              Student Profile
            </div>
          }
          open={viewModalVisible}
          onCancel={() => setViewModalVisible(false)}
          footer={null}
          width={800}
          className="student-modal"
        >
          {selectedStudent && (
            <div className="py-6">
              {/* Student Header */}
              <div className="text-center mb-8">
                <Avatar
                  size={100}
                  className="bg-gradient-to-br from-cyan-500 to-purple-600 text-white font-bold text-2xl mb-4"
                >
                  {getInitials(selectedStudent.name)}
                </Avatar>
                <Title level={2} className="mb-2">
                  {selectedStudent.name}
                </Title>
                <div className="flex justify-center items-center space-x-4 mb-4">
                  <Badge
                    status={getStatusColor(selectedStudent.status)}
                    text={
                      <span className="capitalize font-medium text-lg">
                        {getStatusIcon(selectedStudent.status)}{" "}
                        {selectedStudent.status}
                      </span>
                    }
                  />
                  <Tag
                    className="px-3 py-1 text-sm"
                    style={{
                      backgroundColor: getGradeColor(selectedStudent.grade),
                      color: "white",
                      border: "none",
                    }}
                  >
                    {selectedStudent.grade}
                  </Tag>
                </div>
                <div className="flex justify-center">
                  <div className="bg-gray-100 px-4 py-2 rounded-lg">
                    <Text strong>Student ID: </Text>
                    <Text className="text-blue-600">
                      {selectedStudent.studentId}
                    </Text>
                  </div>
                </div>
              </div>

              <Divider />

              {/* Student Information Grid */}
              <Row gutter={[24, 24]} className="mb-8">
                <Col span={12}>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Text
                      strong
                      className="text-gray-700 flex items-center mb-2"
                    >
                      <MailOutlined className="mr-2 text-blue-600" />
                      Email
                    </Text>
                    <Text className="text-blue-600">
                      {selectedStudent.email}
                    </Text>
                  </div>
                </Col>
                <Col span={12}>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Text
                      strong
                      className="text-gray-700 flex items-center mb-2"
                    >
                      <PhoneOutlined className="mr-2 text-green-600" />
                      Phone
                    </Text>
                    <Text>{selectedStudent.phone}</Text>
                  </div>
                </Col>
                <Col span={12}>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Text
                      strong
                      className="text-gray-700 flex items-center mb-2"
                    >
                      <CalendarOutlined className="mr-2 text-purple-600" />
                      Date of Birth
                    </Text>
                    <Text>
                      {new Date(
                        selectedStudent.dateOfBirth
                      ).toLocaleDateString()}
                    </Text>
                  </div>
                </Col>
                <Col span={12}>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Text
                      strong
                      className="text-gray-700 flex items-center mb-2"
                    >
                      <HomeOutlined className="mr-2 text-indigo-600" />
                      Address
                    </Text>
                    <Text>{selectedStudent.address}</Text>
                  </div>
                </Col>
                <Col span={12}>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Text
                      strong
                      className="text-gray-700 flex items-center mb-2"
                    >
                      <CalendarOutlined className="mr-2 text-cyan-600" />
                      Enrolled At
                    </Text>
                    <Text>
                      {new Date(
                        selectedStudent.enrolledAt
                      ).toLocaleDateString()}
                    </Text>
                  </div>
                </Col>
                <Col span={12}>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Text
                      strong
                      className="text-gray-700 flex items-center mb-2"
                    >
                      <StarOutlined className="mr-2 text-yellow-600" />
                      GPA
                    </Text>
                    <div className="flex items-center space-x-2">
                      <Text
                        className="text-lg font-bold"
                        style={{ color: getGPAColor(selectedStudent.gpa) }}
                      >
                        {selectedStudent.gpa}
                      </Text>
                      <Progress
                        percent={(selectedStudent.gpa / 4) * 100}
                        strokeColor={getGPAColor(selectedStudent.gpa)}
                        size="small"
                        className="flex-1"
                      />
                    </div>
                  </div>
                </Col>
              </Row>

              {/* Parent Information */}
              <Card className="mb-6" title="Parent/Guardian Information">
                <Row gutter={[24, 16]}>
                  <Col span={12}>
                    <Text strong className="text-gray-700">
                      Parent Name:
                    </Text>
                    <div>{selectedStudent.parentName}</div>
                  </Col>
                  <Col span={12}>
                    <Text strong className="text-gray-700">
                      Parent Phone:
                    </Text>
                    <div>{selectedStudent.parentPhone}</div>
                  </Col>
                </Row>
              </Card>

              {/* Subjects */}
              <Card className="mb-6" title="Enrolled Subjects">
                <div className="flex flex-wrap gap-2">
                  {selectedStudent.subjects.map((subject, index) => (
                    <Tag
                      key={index}
                      className="px-3 py-1 text-sm"
                      style={{
                        backgroundColor: "#C9AE6C",
                        color: "white",
                        border: "none",
                      }}
                    >
                      <BookOutlined className="mr-1" />
                      {subject}
                    </Tag>
                  ))}
                </div>
              </Card>

              {/* Action Buttons */}
              <div className="text-center space-x-4">
                {selectedStudent.status !== "blocked" ? (
                  <Button
                    danger
                    size="large"
                    className="px-8"
                    icon={<LockOutlined />}
                    onClick={() => {
                      handleStatusChange(selectedStudent.id, "blocked");
                      setViewModalVisible(false);
                    }}
                  >
                    Block Student
                  </Button>
                ) : (
                  <Button
                    type="primary"
                    size="large"
                    className="bg-green-600 hover:bg-green-700 border-green-600 px-8"
                    icon={<UnlockOutlined />}
                    onClick={() => {
                      handleStatusChange(selectedStudent.id, "active");
                      setViewModalVisible(false);
                    }}
                  >
                    Unblock Student
                  </Button>
                )}
                <Button
                  type="primary"
                  size="large"
                  className="bg-blue-600 hover:bg-blue-700 border-blue-600 px-8"
                  icon={<EditOutlined />}
                >
                  Edit Profile
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default StudentsManagement;
