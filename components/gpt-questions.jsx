
"use client"

const dummyQuestions = [
  { id: 1, type: "MCQ", question: "What is 2 + 2?", subject: "Math" },
  { id: 2, type: "True/False", question: "The Earth is flat.", subject: "Science" },
  { id: 3, type: "Essay", question: "Explain the causes of World War II.", subject: "History" },
];

export default function TeacherQuestionsPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Question Bank</h2>

      {/* Add New Question */}
      <div className="mb-6">
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
          ➕ Add New Question
        </button>
      </div>

      {/* Questions Table */}
      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full table-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Question</th>
              <th className="px-4 py-2 text-left">Type</th>
              <th className="px-4 py-2 text-left">Subject</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dummyQuestions.map((q) => (
              <tr key={q.id} className="border-b">
                <td className="px-4 py-2">{q.question}</td>
                <td className="px-4 py-2">{q.type}</td>
                <td className="px-4 py-2">{q.subject}</td>
                <td className="px-4 py-2 space-x-2">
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
