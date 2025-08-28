"use client";
import React, { useState } from "react";
import {
  Card,
  Input,
  Button,
  Form,
  Avatar,
  Upload,
  Switch,
  Table,
  Tag,
  Space,
  Divider,
  Tooltip,
  notification,
  Modal,
  Select,
  DatePicker,
  Badge,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  BellOutlined,
  CameraOutlined,
  EyeOutlined,
  DeleteOutlined,
  PlusOutlined,
  ShieldCheckOutlined,
  DeviceDesktopOutlined,
  MobileOutlined,
  TabletOutlined,
} from "@ant-design/icons";
import { BarChart3, Book, MonitorSmartphone, Shield } from "lucide-react";
import BreadcrumbsShowcase from "../../../components/ui/BreadCrumbs";

const { Option } = Select;

export default function EnhancedSettingsPage() {
  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  // Sample data for sessions table
  const sessionsData = [
    {
      key: "1",
      device: "MacBook Pro",
      location: "New York, NY",
      lastActive: "2 minutes ago",
      status: "active",
      browser: "Chrome",
      ip: "192.168.1.1",
      type: "desktop",
    },
    {
      key: "2",
      device: "iPhone 14",
      location: "New York, NY",
      lastActive: "1 hour ago",
      status: "inactive",
      browser: "Safari",
      ip: "192.168.1.2",
      type: "mobile",
    },
    {
      key: "3",
      device: "iPad Air",
      location: "Brooklyn, NY",
      lastActive: "2 days ago",
      status: "inactive",
      browser: "Safari",
      ip: "192.168.1.3",
      type: "tablet",
    },
  ];

  const notificationSettings = [
    { key: "email", label: "Email Notifications", enabled: true },
    { key: "push", label: "Push Notifications", enabled: false },
    { key: "sms", label: "SMS Notifications", enabled: true },
    { key: "marketing", label: "Marketing Emails", enabled: false },
  ];

  const columns = [
    {
      title: "Device",
      dataIndex: "device",
      key: "device",
      render: (text, record) => (
        <Space>
          {record.type === "desktop" ? (
            <MonitorSmartphone />
          ) : record.type === "mobile" ? (
            <MobileOutlined />
          ) : (
            <TabletOutlined />
          )}
          <div>
            <div className="font-medium text-[#202938]">{text}</div>
            <div className="text-xs text-gray-500">{record.browser}</div>
          </div>
        </Space>
      ),
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
    },
    {
      title: "Last Active",
      dataIndex: "lastActive",
      key: "lastActive",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "active" ? "#0F7490" : "default"}>
          {status === "active" ? "Active" : "Inactive"}
        </Tag>
      ),
    },
    {
      title: "IP Address",
      dataIndex: "ip",
      key: "ip",
      render: (ip) => (
        <code className="text-xs bg-gray-100 px-2 py-1 rounded">{ip}</code>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Tooltip title="View Details">
            <Button type="text" icon={<EyeOutlined />} size="small" />
          </Tooltip>
          <Tooltip title="Terminate Session">
            <Button type="text" danger icon={<DeleteOutlined />} size="small" />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const handleSaveProfile = async (values) => {
    setLoading(true);
    setTimeout(() => {
      notification.success({
        message: "Profile Updated",
        description: "Your profile has been successfully updated.",
      });
      setLoading(false);
    }, 1000);
  };

  const handleUpdatePassword = async (values) => {
    setLoading(true);
    setTimeout(() => {
      notification.success({
        message: "Password Updated",
        description: "Your password has been successfully changed.",
      });
      passwordForm.resetFields();
      setLoading(false);
    }, 1000);
  };

  const uploadProps = {
    name: "avatar",
    listType: "picture-card",
    className: "avatar-uploader",
    showUploadList: false,
    beforeUpload: () => false,
  };

  const TabButton = ({ id, label, icon, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`flex items-center space-x-3 w-full px-4 py-3 text-left rounded-lg transition-all duration-200 ${
        isActive
          ? "bg-[#0F7490] text-white shadow-lg"
          : "text-[#202938] hover:bg-gray-50"
      }`}
    >
      <span className={`text-lg ${isActive ? "text-white" : "text-[#0F7490]"}`}>
        {icon}
      </span>
      <span className="font-medium">{label}</span>
    </button>
  );

  const breadcrumbs = [
    { label: "Home", href: "/", icon: BarChart3 },
    { label: "settings", href: "/settings", icon: Book, current: true },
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
                Settings
              </h1>
              <p className="text-[#202938]/60 text-lg">
                Manage your account settings and preferences{" "}
              </p>
            </div>
          </div>
        </div>

        <div className=" gap-6">
          {/* Sidebar Navigation */}

          {/* Main Content */}
          <div className="space-y-6">
            {/* Profile Tab */}
            {true && (
              <Card
                title={
                  <div className="flex items-center space-x-2">
                    <UserOutlined className="text-[#0F7490]" />
                    <span>Profile Information</span>
                  </div>
                }
                className="shadow-sm border border-gray-200"
              >
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Avatar Section */}
                  <div className="flex flex-col items-center space-y-4">
                    <div className="relative">
                      {/* <Avatar 
                        size={120} 
                        icon={<UserOutlined />} 
                        className="bg-gradient-to-br from-[#0F7490] to-[#8B5CF6]"
                      /> */}
                      <Upload {...uploadProps}>
                        <Button
                          type="primary"
                          shape="circle"
                          icon={<CameraOutlined />}
                          className="absolute -bottom-2 -right-2 bg-[#C9AE6C] border-[#C9AE6C] hover:bg-[#B59A5C]"
                          size="small"
                        />
                      </Upload>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-[#202938]">
                        Profile Photo
                      </p>
                      <p className="text-sm text-gray-500">
                        JPG, GIF or PNG. 1MB max.
                      </p>
                    </div>
                  </div>

                  {/* Form Section */}
                  <div className="flex-1">
                    <Form
                      form={profileForm}
                      layout="vertical"
                      onFinish={handleSaveProfile}
                      initialValues={{
                        fullName: "",
                        email: "moreda@camp.com",
                        phone: "",
                        location: "",
                        timezone: "",
                        bio: "",
                      }}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Form.Item
                          label="Full Name"
                          name="fullName"
                          rules={[
                            {
                              required: true,
                              message: "Please enter your full name",
                            },
                          ]}
                        >
                          <Input
                            placeholder="Enter your full name"
                            className="h-10"
                          />
                        </Form.Item>

                        <Form.Item
                          label="Email Address"
                          name="email"
                          rules={[
                            {
                              required: true,
                              message: "Please enter your email",
                            },
                            {
                              type: "email",
                              message: "Please enter a valid email",
                            },
                          ]}
                        >
                          <Input
                            placeholder="Enter your email"
                            className="h-10"
                          />
                        </Form.Item>

                        <Form.Item label="Phone Number" name="phone">
                          <Input
                            placeholder="Enter your phone number"
                            className="h-10"
                          />
                        </Form.Item>

                        <Form.Item label="Location" name="location">
                          <Select
                            placeholder="Select your location"
                            className="h-10"
                          >
                            <Option value="ny">New York, NY</Option>
                            <Option value="la">Los Angeles, CA</Option>
                            <Option value="chicago">Chicago, IL</Option>
                          </Select>
                        </Form.Item>
                      </div>

                      <Form.Item label="Bio" name="bio">
                        <Input.TextArea
                          rows={4}
                          placeholder="Tell us about yourself..."
                          maxLength={500}
                          showCount
                        />
                      </Form.Item>

                      <Form.Item>
                        <Button
                          type="primary"
                          htmlType="submit"
                          loading={loading}
                          className="bg-[#0F7490] border-[#0F7490] hover:bg-[#0D6680] h-10 px-8"
                        >
                          Save Changes
                        </Button>
                      </Form.Item>
                    </Form>
                  </div>
                </div>
              </Card>
            )}

            {/* Security Tab */}
            {true && (
              <div className="space-y-6">
                <Card
                  title={
                    <div className="flex items-center space-x-2">
                      <LockOutlined className="text-[#0F7490]" />
                      <span>Change Password</span>
                    </div>
                  }
                  className="shadow-sm border border-gray-200"
                >
                  <Form
                    form={passwordForm}
                    layout="vertical"
                    onFinish={handleUpdatePassword}
                  >
                    <Form.Item
                      label="Current Password"
                      name="currentPassword"
                      rules={[
                        {
                          required: true,
                          message: "Please enter your current password",
                        },
                      ]}
                    >
                      <Input.Password
                        placeholder="Enter current password"
                        className="h-10"
                      />
                    </Form.Item>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Form.Item
                        label="New Password"
                        name="newPassword"
                        rules={[
                          {
                            required: true,
                            message: "Please enter a new password",
                          },
                          {
                            min: 8,
                            message: "Password must be at least 8 characters",
                          },
                        ]}
                      >
                        <Input.Password
                          placeholder="Enter new password"
                          className="h-10"
                        />
                      </Form.Item>

                      <Form.Item
                        label="Confirm New Password"
                        name="confirmPassword"
                        dependencies={["newPassword"]}
                        rules={[
                          {
                            required: true,
                            message: "Please confirm your password",
                          },
                          ({ getFieldValue }) => ({
                            validator(_, value) {
                              if (
                                !value ||
                                getFieldValue("newPassword") === value
                              ) {
                                return Promise.resolve();
                              }
                              return Promise.reject(
                                new Error("Passwords do not match")
                              );
                            },
                          }),
                        ]}
                      >
                        <Input.Password
                          placeholder="Confirm new password"
                          className="h-10"
                        />
                      </Form.Item>
                    </div>

                    <Form.Item>
                      <Button
                        type="primary"
                        htmlType="submit"
                        loading={loading}
                        className="bg-[#0F7490] border-[#0F7490] hover:bg-[#0D6680] h-10 px-8"
                      >
                        Update Password
                      </Button>
                    </Form.Item>
                  </Form>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-table .ant-table-thead > tr > th {
          background-color: #f9fafc;
          border-bottom: 2px solid #e5e7eb;
          font-weight: 600;
          color: #202938;
        }

        .custom-table .ant-table-tbody > tr:hover > td {
          background-color: #f0f9ff;
        }

        .avatar-uploader .ant-upload {
          border: none;
          background: none;
        }
      `}</style>
    </div>
  );
}
