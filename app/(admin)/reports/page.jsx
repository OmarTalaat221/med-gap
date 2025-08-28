"use client"


import { useState } from "react";
import { Search, Download, BarChart3, Eye } from "lucide-react";

const mockStudents = [
  {
    id: 1,
    name: "Sarah Mahmoud",
    email: "sarah@example.com",
    progress: 84,
    averageScore: 92,
    completedExams: 7,
  },
  {
    id: 2,
    name: "Youssef Ali",
    email: "youssef@example.com",
    progress: 65,
    averageScore: 76,
    completedExams: 5,
  },
  {
    id: 3,
    name: "Lina Omar",
    email: "lina@example.com",
    progress: 95,
    averageScore: 98,
    completedExams: 10,
  },
];

export default function StudentReports() {
  const [search, setSearch] = useState("");

  const filteredStudents = mockStudents.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center">
          <BarChart3 className="w-6 h-6 mr-2 text-blue-600" />
          Student Reports
        </h1>
        <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          <Download className="w-4 h-4 mr-2" />
          Export All
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Search students..."
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-x-auto border border-gray-100">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 text-gray-700 text-sm font-semibold">
            <tr>
              <th className="px-6 py-4 text-left">Student</th>
              <th className="px-6 py-4 text-left">Email</th>
              <th className="px-6 py-4 text-left">Progress</th>
              <th className="px-6 py-4 text-left">Avg. Score</th>
              <th className="px-6 py-4 text-left">Exams</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-800">
                  {student.name}
                </td>
                <td className="px-6 py-4 text-gray-600">{student.email}</td>
                <td className="px-6 py-4">
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${student.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500 ml-1">
                    {student.progress}%
                  </span>
                </td>
                <td className="px-6 py-4 text-blue-700 font-semibold">
                  {student.averageScore}%
                </td>
                <td className="px-6 py-4 text-center">
                  {student.completedExams}
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="text-blue-600 hover:underline text-sm flex items-center justify-center mx-auto">
                    <Eye className="w-4 h-4 mr-1" />
                    View Report
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredStudents.length === 0 && (
          <div className="p-8 text-center text-gray-500 text-sm">
            No students found.
          </div>
        )}
      </div>
    </div>
  );
}
