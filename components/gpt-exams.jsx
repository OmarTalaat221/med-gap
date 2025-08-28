
"use client"


const dummyExams = [
  {
    id: 1,
    title: "Algebra Midterm",
    subject: "Math",
    questions: 15,
    date: "2025-07-28",
    status: "Published",
  },
  {
    id: 2,
    title: "Physics Quiz",
    subject: "Physics",
    questions: 10,
    date: "2025-07-20",
    status: "Draft",
  },
];

export default function TeacherExamsPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Exams</h2>

      {/* Add New Exam */}
      <div className="mb-6">
        <a href="/teacher/exams/new" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition">
          ➕ Create New Exam
        </a>
      </div>

      {/* Exams Table */}
      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full table-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Title</th>
              <th className="px-4 py-2 text-left">Subject</th>
              <th className="px-4 py-2 text-left">Questions</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dummyExams.map((exam) => (
              <tr key={exam.id} className="border-b">
                <td className="px-4 py-2">{exam.title}</td>
                <td className="px-4 py-2">{exam.subject}</td>
                <td className="px-4 py-2">{exam.questions}</td>
                <td className="px-4 py-2">{exam.date}</td>
                <td className="px-4 py-2">
                  <span
                    className={
                      exam.status === "Published"
                        ? "text-green-600"
                        : "text-yellow-600"
                    }
                  >
                    {exam.status}
                  </span>
                </td>
                <td className="px-4 py-2 space-x-2">
                  <button className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
                    View
                  </button>
                  <button className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 transition">
                    Edit
                  </button>
                  <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
