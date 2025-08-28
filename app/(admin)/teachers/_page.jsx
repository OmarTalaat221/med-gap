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
} from "antd";
import DataTable from "../../../components/layout/DataTable";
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
  TrophyOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";

const { Text, Title } = Typography;
const { Search } = Input;
const { Option } = Select;

const TeachersManagement = () => {
  const [teachers, setTeachers] = useState([
    {
      id: 1,
      name: "Ahmed Hassan",
      email: "ahmed.hassan@school.edu",
      phone: "+20 100 123 4567",
      subject: "Math",
      status: "pending",
      joinDate: "2024-01-15",
      experience: "5 years",
      qualification: "Masters in Mathematics",
      avatar: null,
    },
    {
      id: 2,
      name: "Nour Adel",
      email: "nour.adel@school.edu",
      phone: "+20 101 234 5678",
      subject: "Physics",
      status: "approved",
      joinDate: "2023-09-10",
      experience: "8 years",
      qualification: "PhD in Physics",
      avatar: null,
    },
    {
      id: 3,
      name: "Omar Salah",
      email: "omar.salah@school.edu",
      phone: "+20 102 345 6789",
      subject: "Biology",
      status: "rejected",
      joinDate: "2024-02-20",
      experience: "3 years",
      qualification: "Bachelors in Biology",
      avatar: null,
    },
    {
      id: 4,
      name: "Sarah Mohamed",
      email: "sarah.mohamed@school.edu",
      phone: "+20 103 456 7890",
      subject: "Chemistry",
      status: "approved",
      joinDate: "2023-11-05",
      experience: "6 years",
      qualification: "Masters in Chemistry",
      avatar: null,
    },
    {
      id: 5,
      name: "Khaled Ali",
      email: "khaled.ali@school.edu",
      phone: "+20 104 567 8901",
      subject: "English",
      status: "pending",
      joinDate: "2024-03-12",
      experience: "4 years",
      qualification: "Bachelors in English Literature",
      avatar: null,
    },
  ]);

  const [filteredTeachers, setFilteredTeachers] = useState(teachers);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let filtered = teachers;

    if (selectedStatus !== "all") {
      filtered = filtered.filter(
        (teacher) => teacher.status === selectedStatus
      );
    }

    if (searchText) {
      filtered = filtered.filter(
        (teacher) =>
          teacher.name.toLowerCase().includes(searchText.toLowerCase()) ||
          teacher.subject.toLowerCase().includes(searchText.toLowerCase()) ||
          teacher.email.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    setFilteredTeachers(filtered);
  }, [teachers, selectedStatus, searchText]);

  const handleStatusChange = (teacherId, newStatus) => {
    setLoading(true);
    setTimeout(() => {
      setTeachers((prevTeachers) =>
        prevTeachers.map((teacher) =>
          teacher.id === teacherId ? { ...teacher, status: newStatus } : teacher
        )
      );
      message.success(`Teacher ${newStatus} successfully!`);
      setLoading(false);
    }, 500);
  };

  const handleViewTeacher = (teacher) => {
    setSelectedTeacher(teacher);
    setViewModalVisible(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "orange";
      case "approved":
        return "green";
      case "rejected":
        return "red";
      default:
        return "default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <ClockCircleOutlined />;
      case "approved":
        return <CheckCircleOutlined />;
      case "rejected":
        return <CloseCircleOutlined />;
      default:
        return null;
    }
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
      title: "Teacher",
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
              <MailOutlined className="mr-1 text-xs" />
              {record.email}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Subject",
      dataIndex: "subject",
      key: "subject",
      render: (subject) => (
        <Tag
          className="px-3 py-1 text-xs font-medium border-0"
          style={{
            backgroundColor: "#C9AE6C",
            color: "white",
          }}
        >
          <BookOutlined className="mr-1" />
          {subject}
        </Tag>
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
      title: "Experience",
      dataIndex: "experience",
      key: "experience",
      render: (experience) => (
        <div className="flex items-center text-gray-700">
          <TrophyOutlined className="mr-2 text-yellow-500" />
          {experience}
        </div>
      ),
    },
    {
      title: "Join Date",
      dataIndex: "joinDate",
      key: "joinDate",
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
              onClick={() => handleViewTeacher(record)}
            />
          </Tooltip>
          {record.status !== "approved" && (
            <Button
              type="primary"
              size="small"
              className="bg-green-600 hover:bg-green-700 border-green-600"
              loading={loading}
              onClick={() => handleStatusChange(record.id, "approved")}
            >
              Approve
            </Button>
          )}
          {record.status !== "rejected" && (
            <Button
              danger
              size="small"
              loading={loading}
              onClick={() => handleStatusChange(record.id, "rejected")}
            >
              Reject
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const stats = {
    total: teachers.length,
    approved: teachers.filter((t) => t.status === "approved").length,
    pending: teachers.filter((t) => t.status === "pending").length,
    rejected: teachers.filter((t) => t.status === "rejected").length,
  };

  const cardItems = [
    {
      title: "Total Teachers",
      valueKey: "total",
      prefix: <UserOutlined className="text-cyan-600" />,
      valueStyle: { color: "#202938" },
    },
    {
      title: "Approved",
      valueKey: "approved",
      prefix: <CheckCircleOutlined className="text-green-500" />,
      valueStyle: { color: "#10b981" },
    },
    {
      title: "Pending",
      valueKey: "pending",
      prefix: <ClockCircleOutlined className="text-yellow-500" />,
      valueStyle: { color: "#f59e0b" },
    },
    {
      title: "Rejected",
      valueKey: "rejected",
      prefix: <CloseCircleOutlined className="text-red-500" />,
      valueStyle: { color: "#ef4444" },
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 relative">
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
            Manage Teachers
          </Title>
          <Text className="text-white text-lg">
            Review and manage teacher applications and profiles
          </Text>
        </div>
      </div>

      <div className="mx-auto py-8">
        {/* Statistics Cards */}
        <Row gutter={[24, 24]} className="mb-8">
          {cardItems.map((item) => (
            <Col key={item.valueKey} xs={24} sm={12} lg={6}>
              <Card className="text-center relative border-1 border-primary/30 hover:shadow-lg transition-shadow duration-300">
                <div className="absolute inset-0">
                  <div className="absolute top-10 left-10 w-20 h-20 bg-teal-200 rounded-full blur-lg opacity-20 animate-pulse"></div>
                  <div className="absolute top-40 right-20 w-16 h-16 bg-orange-200 rounded-full blur-lg opacity-30 animate-bounce delay-1000"></div>
                  <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-blue-200 rounded-full blur-lg opacity-25 animate-ping delay-2000"></div>
                  <div className="absolute top-20 right-1/3 w-8 h-8 bg-purple-200 rounded-full blur-lg opacity-30 animate-pulse delay-500"></div>
                </div>
                <Statistic
                  title={
                    <span className="text-gray-600 font-medium">
                      {item.title}
                    </span>
                  }
                  value={stats[item.valueKey]}
                  valueStyle={{
                    fontSize: "2rem",
                    fontWeight: "bold",
                    ...item.valueStyle,
                  }}
                  prefix={item.prefix}
                />
              </Card>
            </Col>
          ))}
        </Row>

        {/* Filters Section */}
        <Card className="mb-6 bg-gradient-to-r from-gray-50 to-blue-50 border-0 shadow-sm">
          <div className="flex flex-wrap items-center gap-4">
            <Search
              placeholder="Search teachers by name, subject, or email..."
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
              <Option value="pending">
                <ClockCircleOutlined className="mr-2" />
                Pending
              </Option>
              <Option value="approved">
                <CheckCircleOutlined className="mr-2" />
                Approved
              </Option>
              <Option value="rejected">
                <CloseCircleOutlined className="mr-2" />
                Rejected
              </Option>
            </Select>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              size="large"
              className="bg-cyan-600 hover:bg-cyan-700 border-cyan-600"
            >
              Add Teacher
            </Button>
          </div>
        </Card>

        {/* Table */}
        <Card className="shadow-lg border-0">
          <DataTable
            searchable={false}
            table={{ header: columns, rows: filteredTeachers }}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => (
                <span className="text-gray-600">
                  Showing {range[0]}-{range[1]} of {total} teachers
                </span>
              ),
            }}
          />
          {/* <Table
            columns={columns}
            dataSource={filteredTeachers}
            rowKey="id"
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => (
                <span className="text-gray-600">
                  Showing {range[0]}-{range[1]} of {total} teachers
                </span>
              ),
            }}
            scroll={{ x: 800 }}
            className="custom-table"
          /> */}
        </Card>

        {/* View Teacher Modal */}
        <Modal
          title={
            <div className="text-xl font-semibold text-gray-800">
              Teacher Details
            </div>
          }
          open={viewModalVisible}
          onCancel={() => setViewModalVisible(false)}
          footer={null}
          width={700}
          className="teacher-modal"
        >
          {selectedTeacher && (
            <div className="py-6">
              {/* Teacher Header */}
              <div className="text-center mb-8">
                <Avatar
                  size={100}
                  className="bg-gradient-to-br from-cyan-500 to-purple-600 text-white font-bold text-2xl mb-4"
                >
                  {getInitials(selectedTeacher.name)}
                </Avatar>
                <Title level={2} className="mb-2">
                  {selectedTeacher.name}
                </Title>
                <Badge
                  status={getStatusColor(selectedTeacher.status)}
                  text={
                    <span className="capitalize font-medium text-lg">
                      {getStatusIcon(selectedTeacher.status)}{" "}
                      {selectedTeacher.status}
                    </span>
                  }
                />
              </div>

              <Divider />

              {/* Teacher Information Grid */}
              <Row gutter={[24, 24]} className="mb-8">
                <Col span={12}>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Text
                      strong
                      className="text-gray-700 flex items-center mb-2"
                    >
                      <BookOutlined className="mr-2 text-yellow-600" />
                      Subject
                    </Text>
                    <Tag
                      className="px-3 py-1 text-sm"
                      style={{
                        backgroundColor: "#C9AE6C",
                        color: "white",
                        border: "none",
                      }}
                    >
                      {selectedTeacher.subject}
                    </Tag>
                  </div>
                </Col>
                <Col span={12}>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Text
                      strong
                      className="text-gray-700 flex items-center mb-2"
                    >
                      <TrophyOutlined className="mr-2 text-yellow-600" />
                      Experience
                    </Text>
                    <Text className="text-lg">
                      {selectedTeacher.experience}
                    </Text>
                  </div>
                </Col>
                <Col span={12}>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Text
                      strong
                      className="text-gray-700 flex items-center mb-2"
                    >
                      <MailOutlined className="mr-2 text-blue-600" />
                      Email
                    </Text>
                    <Text className="text-sm text-blue-600">
                      {selectedTeacher.email}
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
                    <Text>{selectedTeacher.phone}</Text>
                  </div>
                </Col>
                <Col span={12}>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Text
                      strong
                      className="text-gray-700 flex items-center mb-2"
                    >
                      <CalendarOutlined className="mr-2 text-purple-600" />
                      Join Date
                    </Text>
                    <Text>
                      {new Date(selectedTeacher.joinDate).toLocaleDateString()}
                    </Text>
                  </div>
                </Col>
                <Col span={12}>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Text
                      strong
                      className="text-gray-700 flex items-center mb-2"
                    >
                      <TrophyOutlined className="mr-2 text-indigo-600" />
                      Qualification
                    </Text>
                    <Text>{selectedTeacher.qualification}</Text>
                  </div>
                </Col>
              </Row>

              {/* Action Buttons */}
              <div className="text-center space-x-4">
                {selectedTeacher.status !== "approved" && (
                  <Button
                    type="primary"
                    size="large"
                    className="bg-green-600 hover:bg-green-700 border-green-600 px-8"
                    icon={<CheckCircleOutlined />}
                    onClick={() => {
                      handleStatusChange(selectedTeacher.id, "approved");
                      setViewModalVisible(false);
                    }}
                  >
                    Approve Teacher
                  </Button>
                )}
                {selectedTeacher.status !== "rejected" && (
                  <Button
                    danger
                    size="large"
                    className="px-8"
                    icon={<CloseCircleOutlined />}
                    onClick={() => {
                      handleStatusChange(selectedTeacher.id, "rejected");
                      setViewModalVisible(false);
                    }}
                  >
                    Reject Teacher
                  </Button>
                )}
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default TeachersManagement;
