"use client"

import React, { useState } from 'react';
import { 
  Users, 
  GraduationCap, 
  HelpCircle, 
  FileText, 
  Bell, 
  Settings, 
  BarChart3,
  TrendingUp,
  Award,
  Calendar,
  Search,
  Filter,
  MoreVertical,
  ChevronRight
} from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [notifications, setNotifications] = useState(3);

  const menuItems = [
    { name: 'Overview', icon: BarChart3 },
    { name: 'Teachers', icon: Users },
    { name: 'Students', icon: GraduationCap },
    { name: 'Questions', icon: HelpCircle },
    { name: 'Exams', icon: FileText },
    { name: 'Notifications', icon: Bell, badge: notifications },
    { name: 'Settings', icon: Settings }
  ];

  const stats = [
    { 
      title: 'Teachers', 
      value: '120', 
      icon: Users, 
      change: '+5%',
      trend: 'up',
      color: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    { 
      title: 'Students', 
      value: '340', 
      icon: GraduationCap, 
      change: '+12%',
      trend: 'up',
      color: 'bg-green-50 text-green-600 border-green-200'
    },
    { 
      title: 'Questions', 
      value: '1,230', 
      icon: HelpCircle, 
      change: '+8%',
      trend: 'up',
      color: 'bg-purple-50 text-purple-600 border-purple-200'
    },
    { 
      title: 'Active Exams', 
      value: '24', 
      icon: Award, 
      change: '+3%',
      trend: 'up',
      color: 'bg-yellow-50 text-yellow-600 border-yellow-200'
    }
  ];

  const recentActivities = [
    { action: 'New teacher registered', time: '2 hours ago', type: 'user' },
    { action: 'Exam "Math Final" created', time: '4 hours ago', type: 'exam' },
    { action: '15 new questions added', time: '1 day ago', type: 'question' },
    { action: 'Student performance report generated', time: '2 days ago', type: 'report' }
  ];

  return (

        <main className="">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className={`bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow ${stat.color.split(' ')[2]}`}>
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-lg ${stat.color}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex items-center text-green-600 text-sm font-medium">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      {stat.change}
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h3 className="text-sm font-medium text-gray-600">{stat.title}</h3>
                    <p className="text-3xl font-bold mt-1" style={{ color: '#202938' }}>
                      {stat.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Activity */}
            <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold" style={{ color: '#202938' }}>
                  Recent Activity
                </h3>
                <button className="text-sm font-medium hover:underline" style={{ color: '#0F7490' }}>
                  View All
                </button>
              </div>
              
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center p-4 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#F9FAFC' }}>
                      {activity.type === 'user' && <Users className="w-5 h-5" style={{ color: '#0F7490' }} />}
                      {activity.type === 'exam' && <FileText className="w-5 h-5" style={{ color: '#C9AE6C' }} />}
                      {activity.type === 'question' && <HelpCircle className="w-5 h-5" style={{ color: '#8B5CF6' }} />}
                      {activity.type === 'report' && <BarChart3 className="w-5 h-5" style={{ color: '#0F7490' }} />}
                    </div>
                    
                    <div className="flex-1">
                      <p className="font-medium" style={{ color: '#202938' }}>
                        {activity.action}
                      </p>
                      <p className="text-sm text-gray-600">{activity.time}</p>
                    </div>
                    
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-6" style={{ color: '#202938' }}>
                Quick Actions
              </h3>
              
              <div className="space-y-3">
                <button className="w-full text-left p-4 rounded-lg border-2 border-dashed border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all">
                  <div className="flex items-center">
                    <Users className="w-5 h-5 mr-3" style={{ color: '#0F7490' }} />
                    <span className="font-medium" style={{ color: '#202938' }}>Add New Teacher</span>
                  </div>
                </button>
                
                <button className="w-full text-left p-4 rounded-lg border-2 border-dashed border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all">
                  <div className="flex items-center">
                    <FileText className="w-5 h-5 mr-3" style={{ color: '#C9AE6C' }} />
                    <span className="font-medium" style={{ color: '#202938' }}>Create New Exam</span>
                  </div>
                </button>
                
                <button className="w-full text-left p-4 rounded-lg border-2 border-dashed border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all">
                  <div className="flex items-center">
                    <HelpCircle className="w-5 h-5 mr-3" style={{ color: '#8B5CF6' }} />
                    <span className="font-medium" style={{ color: '#202938' }}>Add Questions</span>
                  </div>
                </button>
                
                <button className="w-full text-left p-4 rounded-lg border-2 border-dashed border-gray-200 hover:border-yellow-300 hover:bg-yellow-50 transition-all">
                  <div className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-3" style={{ color: '#0F7490' }} />
                    <span className="font-medium" style={{ color: '#202938' }}>View Reports</span>
                  </div>
                </button>
              </div>

              {/* Upcoming Events */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <h4 className="font-semibold mb-4" style={{ color: '#202938' }}>
                  Upcoming Events
                </h4>
                
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Calendar className="w-4 h-4 mr-2" style={{ color: '#8B5CF6' }} />
                    <span className="text-gray-600">Math Exam - Aug 5</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Calendar className="w-4 h-4 mr-2" style={{ color: '#C9AE6C' }} />
                    <span className="text-gray-600">Teacher Meeting - Aug 8</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Calendar className="w-4 h-4 mr-2" style={{ color: '#0F7490' }} />
                    <span className="text-gray-600">Report Due - Aug 12</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
  );
};

export default Dashboard;