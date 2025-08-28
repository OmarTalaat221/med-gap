"use client";

import React, { useState } from "react";
import {
  Plus,
  FileText,
  BarChart3,
  Users,
  BookOpen,
  Award,
  TrendingUp,
  Calendar,
  Layers,
  Library,
} from "lucide-react";

const Dashboard = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const stats = [
    {
      id: 1,
      title: "Modules",
      value: "4",
      icon: BookOpen,
      color: "text-[#0F7490]",
      bgGradient: "from-[#0F7490]/10 to-[#0F7490]/5",
      borderColor: "border-[#0F7490]/20",
      trend: "+12 this week",
    },
    {
      id: 2,
      title: "Exams Created",
      value: "12",
      icon: FileText,
      color: "text-[#C9AE6C]",
      bgGradient: "from-[#C9AE6C]/10 to-[#C9AE6C]/5",
      borderColor: "border-[#C9AE6C]/20",
      trend: "+3 this month",
    },
    {
      id: 3,
      title: "Students Participated",
      value: "320",
      icon: Users,
      color: "text-[#8B5CF6]",
      bgGradient: "from-[#8B5CF6]/10 to-[#8B5CF6]/5",
      borderColor: "border-[#8B5CF6]/20",
      trend: "+45 active today",
    },
    {
      id: 4,
      title: "Flashcards",
      value: "156",
      icon: Layers, // or Brain, Zap, or other suitable icon
      color: "text-[#059669]",
      bgGradient: "from-[#059669]/10 to-[#059669]/5",
      borderColor: "border-[#059669]/20",
      trend: "+28 created today",
    },
    {
      id: 5,
      title: "Digital Library",
      value: "89",
      icon: Library, // or Archive, Folder, or BookMarked
      color: "text-[#DC2626]",
      bgGradient: "from-[#DC2626]/10 to-[#DC2626]/5",
      borderColor: "border-[#DC2626]/20",
      trend: "+7 resources added",
    },
  ];

  const actions = [
    {
      id: 1,
      title: "View My Modules",
      icon: BookOpen,
      bgColor: "bg-gradient-to-br from-[#0F7490] to-[#0F7490]/80",
      hoverColor: "hover:from-[#0F7490]/90 hover:to-[#0F7490]/70",
      description: "Create engaging questions for your students",
    },
    {
      id: 2,
      title: "Create New Exam",
      icon: FileText,
      bgColor: "bg-gradient-to-br from-[#C9AE6C] to-[#C9AE6C]/80",
      hoverColor: "hover:from-[#C9AE6C]/90 hover:to-[#C9AE6C]/70",
      description: "Build comprehensive assessments",
    },
    {
      id: 3,
      title: "View Student Reports",
      icon: BarChart3,
      bgColor: "bg-gradient-to-br from-[#8B5CF6] to-[#8B5CF6]/80",
      hoverColor: "hover:from-[#8B5CF6]/90 hover:to-[#8B5CF6]/70",
      description: "Analyze student performance data",
    },
  ];

  const recentActivity = [
    {
      id: 1,
      action: "Math Quiz completed by 25 students",
      time: "2 hours ago",
      type: "exam",
    },
    {
      id: 2,
      action: "New question added to Physics bank",
      time: "4 hours ago",
      type: "question",
    },
    {
      id: 3,
      action: "Science Exam created",
      time: "1 day ago",
      type: "report",
    },
    {
      id: 4,
      action: "15 students joined Chemistry class",
      time: "5 hours ago",
      type: "exam",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFC] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#202938] mb-2">
                Teacher Dashboard
              </h1>
              <p className="text-[#202938]/60 text-lg">
                Welcome back! Here's what's happening with your classes today.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
                <Calendar className="w-6 h-6 text-[#0F7490]" />
              </div>
              <div className="text-right">
                <p className="text-sm text-[#202938]/60">Today</p>
                <p className="font-semibold text-[#202938]">August 2, 2025</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.id}
                className={`bg-gradient-to-br ${stat.bgGradient} border ${stat.borderColor} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105`}
                onMouseEnter={() => setHoveredCard(stat.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-3 rounded-xl bg-white shadow-sm ${stat.color}`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div
                    className={`transition-all duration-300 ${
                      hoveredCard === stat.id
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 translate-x-2"
                    }`}
                  >
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  </div>
                </div>
                <div>
                  <h3 className="text-[#202938]/70 text-sm font-medium mb-1">
                    {stat.title}
                  </h3>
                  <p className="text-3xl font-bold text-[#202938] mb-2">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#202938]/50">{stat.trend}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {actions.map((action) => {
            const IconComponent = action.icon;
            return (
              <button
                key={action.id}
                className={`${action.bgColor} ${action.hoverColor} text-white rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-xl group`}
              >
                <div className="flex items-center justify-between mb-3">
                  <IconComponent className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" />
                  <div className="w-2 h-2 bg-white/30 rounded-full group-hover:bg-white/50 transition-colors duration-300"></div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-left">
                  {action.title}
                </h3>
                <p className="text-white/80 text-sm text-left">
                  {action.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Recent Activity & Quick Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-[#202938]">
                Recent Activity
              </h3>
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={activity.id}
                  className="flex items-start space-x-4 p-3 rounded-xl hover:bg-gray-50 transition-colors duration-200"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === "exam"
                        ? "bg-[#C9AE6C]"
                        : activity.type === "question"
                        ? "bg-[#0F7490]"
                        : "bg-[#8B5CF6]"
                    }`}
                  ></div>
                  <div className="flex-1">
                    <p className="text-[#202938] text-sm">{activity.action}</p>
                    <p className="text-[#202938]/50 text-xs mt-1">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Overview */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-[#202938] mb-6">
              Performance Overview
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[#202938]/70 text-sm">Average Score</span>
                <span className="font-bold text-[#202938]">84.2%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-[#0F7490] to-[#8B5CF6] h-2 rounded-full"
                  style={{ width: "84.2%" }}
                ></div>
              </div>

              <div className="flex items-center justify-between mt-6">
                <span className="text-[#202938]/70 text-sm">
                  Completion Rate
                </span>
                <span className="font-bold text-[#202938]">92.5%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-[#C9AE6C] to-[#0F7490] h-2 rounded-full"
                  style={{ width: "92.5%" }}
                ></div>
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-[#8B5CF6]/10 to-[#0F7490]/10 rounded-xl border border-[#8B5CF6]/20">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-[#8B5CF6]" />
                  <span className="text-sm font-medium text-[#202938]">
                    Top performing class: Advanced Mathematics
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
