"use client";

import React, { useState } from "react";
import { Card, Button, Modal, message, Tooltip } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  SettingOutlined,
  BookOutlined,
  ExperimentOutlined,
  BugOutlined,
  PlusOutlined,
  StarOutlined,
  UsersOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { Users } from "lucide-react";

const CourseCards = () => {
  const [deleteModal, setDeleteModal] = useState({
    visible: false,
    course: null,
  });

  const courses = [
    {
      id: 1,
      title: "Mathematics",
      code: "MTH101",
      icon: <BookOutlined className="text-2xl" />,
      description:
        "Fundamental mathematical concepts and problem-solving techniques",
      students: 245,
      units: 12,
      color: "from-blue-500 to-cyan-500",
      bgPattern: "bg-gradient-to-br from-blue-50 to-cyan-50",
    },
    {
      id: 2,
      title: "Physics",
      code: "PHY201",
      icon: <ExperimentOutlined className="text-2xl" />,
      description: "Classical mechanics, thermodynamics, and modern physics",
      students: 189,
      units: 15,
      color: "from-yellow-500 to-orange-500",
      bgPattern: "bg-gradient-to-br from-yellow-50 to-orange-50",
    },
    {
      id: 3,
      title: "Biology",
      code: "BIO111",
      icon: <BugOutlined className="text-2xl" />,
      description: "Life sciences, cellular biology, and ecosystem dynamics",
      students: 312,
      units: 18,
      color: "from-purple-500 to-indigo-500",
      bgPattern: "bg-gradient-to-br from-purple-50 to-indigo-50",
    },
  ];

  const handleDelete = (course) => {
    setDeleteModal({ visible: true, course });
  };

  const confirmDelete = () => {
    message.success(`${deleteModal.course.title} course deleted successfully`);
    setDeleteModal({ visible: false, course: null });
  };

  const handleManageUnits = (course) => {
    message.info(`Managing units for ${course.title}`);
  };

  const handleEdit = (course) => {
    message.info(`Editing ${course.title} course`);
  };

  return (
    <div style={{ backgroundColor: "#F9FAFC" }} className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#202938] mb-2">
                Course Management
              </h1>
              <p className="text-[#202938]/60 text-lg">
                Manage your academic courses with ease
              </p>
            </div>
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-8">
          {courses.map((course) => (
            <Card
              key={course.id}
              className={`relative cursor-pointer overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0 ${course.bgPattern}`}
              style={{
                body: {
                  padding: 9,
                },
                borderRadius: "20px",
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              {/* Decorative Elements */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 -translate-y-16 translate-x-16"
                style={{
                  background: `linear-gradient(135deg, #0F7490, #8B5CF6)`,
                }}
              />
              <div
                className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-10 translate-y-12 -translate-x-12"
                style={{
                  background: `linear-gradient(135deg, #C9AE6C, #0F7490)`,
                }}
              />

              <div className="p-8 relative z-10">
                {/* Course Header */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`p-4 rounded-2xl bg-gradient-to-r ${course.color} text-white shadow-lg`}
                  >
                    {course.icon}
                  </div>
                </div>

                {/* Course Info */}
                <div className="mb-6">
                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{ color: "#202938" }}
                  >
                    {course.title}
                  </h3>
                  <p
                    className="text-sm font-medium mb-3 px-3 py-1 rounded-full inline-block"
                    style={{ backgroundColor: "#0F7490", color: "white" }}
                  >
                    Code: {course.code}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="text-center flex flex-col justify-center items-center p-3 rounded-xl bg-white/50 backdrop-blur-sm">
                    <Users
                      className="text-lg mb-1 text-center"
                      style={{ color: "#0F7490" }}
                    />
                    <div
                      className="font-bold text-lg"
                      style={{ color: "#202938" }}
                    >
                      {course.students}
                    </div>
                    <div className="text-xs text-gray-600">Students</div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-white/50 backdrop-blur-sm">
                    <ClockCircleOutlined
                      className="text-lg mb-1"
                      style={{ color: "#8B5CF6" }}
                    />
                    <div
                      className="font-bold text-lg"
                      style={{ color: "#202938" }}
                    >
                      {course.units}
                    </div>
                    <div className="text-xs text-gray-600">Units</div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseCards;
