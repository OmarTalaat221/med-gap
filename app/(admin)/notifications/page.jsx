"use client";
import React, { useState } from "react";
import {
  Bell,
  Users,
  FileText,
  HelpCircle,
  Calendar,
  Check,
  X,
  Settings,
  Filter,
  Search,
  MoreVertical,
  Clock,
  UserPlus,
  BookOpen,
  AlertTriangle,
  Star,
  Archive,
  Trash2,
  Eye,
  CheckCheck,
  Pill,
  BarChart3,
} from "lucide-react";
import BreadcrumbsShowcase from "../../../components/ui/BreadCrumbs";

const NotificationsPage = () => {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const colors = {
    primary: "#0F7490",
    secondary: "#C9AE6C",
    accent: "#8B5CF6",
    background: "#F9FAFC",
    text: "#202938",
  };

  const notifications = [
    {
      id: 1,
      type: "student",
      title: "New Student Enrolled",
      message: "Ahmed Youssef joined your 'Cardiology' class.",
      time: "2 hours ago",
      isRead: false,
      priority: "medium",
      category: "enrollment",
      avatar: "AY",
    },
    {
      id: 2,
      type: "exam",
      title: "Upcoming Exam",
      message: "Neurology midterm exam is scheduled for August 10.",
      time: "1 day ago",
      isRead: false,
      priority: "high",
      category: "exam",
      avatar: null,
    },
    {
      id: 3,
      type: "question",
      title: "Question Submitted for Review",
      message: "1 new question added by the system needs your validation.",
      time: "3 days ago",
      isRead: true,
      priority: "medium",
      category: "review",
      avatar: null,
    },
    {
      id: 4,
      type: "workshop",
      title: "Teacher Workshop",
      message: "You're invited to a training workshop on adaptive testing.",
      time: "1 week ago",
      isRead: true,
      priority: "low",
      category: "training",
      avatar: null,
    },
    {
      id: 5,
      type: "system",
      title: "System Update",
      message: "New features have been added to the question bank.",
      time: "2 weeks ago",
      isRead: false,
      priority: "low",
      category: "system",
      avatar: null,
    },
    {
      id: 6,
      type: "grade",
      title: "Grading Complete",
      message: "Physics Quiz has been automatically graded for 28 students.",
      time: "3 days ago",
      isRead: true,
      priority: "medium",
      category: "grading",
      avatar: null,
    },
  ];

  const categories = [
    { value: "all", label: "All Notifications", count: notifications.length },
    {
      value: "enrollment",
      label: "Student Enrollment",
      count: notifications.filter((n) => n.category === "enrollment").length,
    },
    {
      value: "exam",
      label: "Exams & Tests",
      count: notifications.filter((n) => n.category === "exam").length,
    },
    {
      value: "review",
      label: "Reviews",
      count: notifications.filter((n) => n.category === "review").length,
    },
    {
      value: "training",
      label: "Training",
      count: notifications.filter((n) => n.category === "training").length,
    },
    {
      value: "system",
      label: "System",
      count: notifications.filter((n) => n.category === "system").length,
    },
    {
      value: "grading",
      label: "Grading",
      count: notifications.filter((n) => n.category === "grading").length,
    },
  ];

  const getNotificationIcon = (type) => {
    const iconProps = { className: "w-5 h-5" };
    switch (type) {
      case "student":
        return <UserPlus {...iconProps} />;
      case "exam":
        return <FileText {...iconProps} />;
      case "question":
        return <HelpCircle {...iconProps} />;
      case "workshop":
        return <Calendar {...iconProps} />;
      case "system":
        return <Settings {...iconProps} />;
      case "grade":
        return <BookOpen {...iconProps} />;
      default:
        return <Bell {...iconProps} />;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case "student":
        return colors.primary;
      case "exam":
        return colors.secondary;
      case "question":
        return colors.accent;
      case "workshop":
        return "#10B981";
      case "system":
        return "#6B7280";
      case "grade":
        return "#F59E0B";
      default:
        return colors.primary;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-600 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-600 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-600 border-green-200";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  const filteredNotifications = notifications.filter((notification) => {
    const matchesSearch =
      notification.title.toLowerCase().includes(searchText.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || notification.category === selectedCategory;
    const matchesReadStatus = !showUnreadOnly || !notification.isRead;
    return matchesSearch && matchesCategory && matchesReadStatus;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleSelectNotification = (id) => {
    setSelectedNotifications((prev) =>
      prev.includes(id) ? prev.filter((nId) => nId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedNotifications(
      selectedNotifications.length === filteredNotifications.length
        ? []
        : filteredNotifications.map((n) => n.id)
    );
  };

  const markAsRead = (ids) => {
    // Implementation for marking notifications as read
    console.log("Mark as read:", ids);
  };

  const deleteNotifications = (ids) => {
    // Implementation for deleting notifications
    console.log("Delete notifications:", ids);
  };

  const breadcrumbs = [
    { label: "Home", href: "/", icon: BarChart3 },
    {
      label: "Notifications",
      href: "/notifications",
      icon: Bell,
      current: true,
    },
  ];

  return (
    <div
      className="min-h-screen p-6"
      style={{ backgroundColor: colors.background }}
    >
      <div className="max-w-7xl mx-auto ">
        <BreadcrumbsShowcase items={breadcrumbs} variant="pill" />

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div
                className="p-3 rounded-xl relative"
                style={{ backgroundColor: `${colors.primary}20` }}
              >
                <Bell className="w-8 h-8" style={{ color: colors.primary }} />
                {unreadCount > 0 && (
                  <div
                    className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ backgroundColor: "#EF4444" }}
                  >
                    {unreadCount}
                  </div>
                )}
              </div>
              <div>
                <h1
                  className="text-3xl font-bold mb-2"
                  style={{ color: colors.text }}
                >
                  Notifications
                </h1>
                <p className="text-gray-600">
                  Stay updated with your teaching activities
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowUnreadOnly(!showUnreadOnly)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  showUnreadOnly
                    ? "text-white shadow-lg"
                    : "border-2 hover:scale-105"
                }`}
                style={{
                  backgroundColor: showUnreadOnly
                    ? colors.primary
                    : "transparent",
                  borderColor: showUnreadOnly ? colors.primary : colors.primary,
                  color: showUnreadOnly ? "white" : colors.primary,
                }}
              >
                {showUnreadOnly ? "Show All" : "Unread Only"}
              </button>

              <button
                className="p-2 rounded-lg border-2 transition-all duration-300 hover:scale-105"
                style={{
                  borderColor: colors.secondary,
                  color: colors.secondary,
                }}
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 ">
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1 sticky top-0 ">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 sticky top-6">
              <h3
                className="text-lg font-semibold mb-4"
                style={{ color: colors.text }}
              >
                Categories
              </h3>

              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => setSelectedCategory(category.value)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-300 text-left ${
                      selectedCategory === category.value
                        ? "shadow-md transform scale-[1.02]"
                        : "hover:bg-gray-50"
                    }`}
                    style={{
                      backgroundColor:
                        selectedCategory === category.value
                          ? `${colors.primary}15`
                          : "transparent",
                      color:
                        selectedCategory === category.value
                          ? colors.primary
                          : colors.text,
                    }}
                  >
                    <span className="font-medium">{category.label}</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-bold ${
                        selectedCategory === category.value
                          ? "text-white"
                          : "text-gray-500 bg-gray-100"
                      }`}
                      style={{
                        backgroundColor:
                          selectedCategory === category.value
                            ? colors.primary
                            : undefined,
                      }}
                    >
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="mt-8 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                <h4 className="font-semibold text-blue-800 mb-3">
                  Quick Stats
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-blue-600">Total Notifications</span>
                    <span className="font-bold text-blue-800">
                      {notifications.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-600">Unread</span>
                    <span className="font-bold text-blue-800">
                      {unreadCount}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-600">High Priority</span>
                    <span className="font-bold text-blue-800">
                      {
                        notifications.filter((n) => n.priority === "high")
                          .length
                      }
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Actions */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6">
              <div className="flex flex-col gap-2  md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                {/* Search */}
                <div className="relative flex-1 ">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search notifications..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none transition-all duration-300"
                    style={{ focusBorderColor: colors.primary }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = colors.primary)
                    }
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>

                {/* Bulk Actions */}
                {selectedNotifications.length > 0 && (
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">
                      {selectedNotifications.length} selected
                    </span>
                    <button
                      onClick={() => markAsRead(selectedNotifications)}
                      className="flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium text-white"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <CheckCheck className="w-4 h-4" />
                      <span>Mark Read</span>
                    </button>
                    <button
                      onClick={() => deleteNotifications(selectedNotifications)}
                      className="flex items-center space-x-1 px-3 py-2 bg-red-500 text-white rounded-lg text-sm font-medium"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Notifications List */}
            <div className="space-y-4">
              {/* Select All */}
              {filteredNotifications.length > 0 && (
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={
                        selectedNotifications.length ===
                        filteredNotifications.length
                      }
                      onChange={handleSelectAll}
                      className="w-4 h-4 rounded focus:ring-2"
                      style={{ accentColor: colors.primary }}
                    />
                    <span className="text-sm font-medium text-gray-600">
                      Select all notifications
                    </span>
                  </label>
                </div>
              )}

              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`bg-white rounded-2xl p-6 shadow-lg border transition-all duration-300 hover:shadow-xl hover:scale-[1.01] ${
                    notification.isRead
                      ? "border-gray-100"
                      : "border-l-4 shadow-md"
                  }`}
                  style={{
                    borderLeftColor: !notification.isRead
                      ? getNotificationColor(notification.type)
                      : undefined,
                  }}
                >
                  <div className="flex items-start space-x-4">
                    {/* Checkbox */}
                    <input
                      type="checkbox"
                      checked={selectedNotifications.includes(notification.id)}
                      onChange={() => handleSelectNotification(notification.id)}
                      className="mt-1 w-4 h-4 rounded focus:ring-2"
                      style={{ accentColor: colors.primary }}
                    />

                    {/* Icon/Avatar */}
                    <div className="flex-shrink-0">
                      {notification.avatar ? (
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                          style={{
                            backgroundColor: getNotificationColor(
                              notification.type
                            ),
                          }}
                        >
                          {notification.avatar}
                        </div>
                      ) : (
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center"
                          style={{
                            backgroundColor: `${getNotificationColor(
                              notification.type
                            )}20`,
                            color: getNotificationColor(notification.type),
                          }}
                        >
                          {getNotificationIcon(notification.type)}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3
                              className={`text-lg font-semibold ${
                                notification.isRead ? "text-gray-700" : ""
                              }`}
                              style={{
                                color: notification.isRead
                                  ? undefined
                                  : colors.text,
                              }}
                            >
                              {notification.title}
                            </h3>

                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(
                                notification.priority
                              )}`}
                            >
                              {notification.priority}
                            </span>

                            {!notification.isRead && (
                              <div
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: colors.primary }}
                              />
                            )}
                          </div>

                          <p className="text-gray-600 mb-3 leading-relaxed">
                            {notification.message}
                          </p>

                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{notification.time}</span>
                            </div>
                            <span
                              className="px-2 py-1 rounded-full text-xs"
                              style={{
                                backgroundColor: `${getNotificationColor(
                                  notification.type
                                )}15`,
                                color: getNotificationColor(notification.type),
                              }}
                            >
                              {notification.category}
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center space-x-2 ml-4">
                          {!notification.isRead && (
                            <button
                              onClick={() => markAsRead([notification.id])}
                              className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
                              style={{
                                backgroundColor: `${colors.primary}15`,
                                color: colors.primary,
                              }}
                              title="Mark as read"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          )}

                          <button
                            className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
                            style={{
                              backgroundColor: `${colors.secondary}15`,
                              color: colors.secondary,
                            }}
                            title="View details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() =>
                              deleteNotifications([notification.id])
                            }
                            className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-all duration-200 hover:scale-110"
                            title="Delete notification"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Empty State */}
              {filteredNotifications.length === 0 && (
                <div className="bg-white rounded-2xl p-12 shadow-lg border border-gray-100 text-center">
                  <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    No notifications found
                  </h3>
                  <p className="text-gray-500">
                    {searchText || selectedCategory !== "all" || showUnreadOnly
                      ? "Try adjusting your search or filter criteria"
                      : "You're all caught up! No new notifications."}
                  </p>
                </div>
              )}
            </div>

            {/* Load More */}
            {filteredNotifications.length > 0 && (
              <div className="mt-8 text-center">
                <button
                  className="px-6 py-3 border-2 rounded-xl font-medium transition-all duration-300 hover:scale-105"
                  style={{
                    borderColor: colors.primary,
                    color: colors.primary,
                  }}
                >
                  Load More Notifications
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
