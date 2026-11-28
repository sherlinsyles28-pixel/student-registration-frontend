"use client";

import { useEffect, useState } from "react";

type Student = {
  student_id: number;
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  course: string;
  gender: string;
  city: string;
  state: string;
  created_at: string;
};

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/students`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch students");
        }
        return response.json();
      })
      .then((data) => setStudents(data))
      .catch(() => setError("Unable to load students. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600">
            STUDENT PORTAL
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-800">
            Registered Students
          </h1>

          <p className="mt-2 text-slate-500">
            View students registered in the system.
          </p>
        </div>

        <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Registered Students
          </p>

          <p className="mt-2 text-3xl font-bold text-blue-600">
            {students.length}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          {loading && (
            <p className="p-6 text-slate-500">
              Loading students...
            </p>
          )}

          {error && (
            <p className="p-6 text-red-600">
              {error}
            </p>
          )}

          {!loading && !error && students.length === 0 && (
            <p className="p-6 text-slate-500">
              No students registered yet.
            </p>
          )}

          {!loading && !error && students.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">

                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-4">ID</th>
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Mobile</th>
                    <th className="p-4">Course</th>
                    <th className="p-4">Location</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                    <tr
                      key={student.student_id}
                      className="border-t border-slate-100 hover:bg-slate-50"
                    >
                      <td className="p-4">
                        {student.student_id}
                      </td>

                      <td className="p-4 font-medium text-slate-800">
                        {student.first_name} {student.last_name}
                      </td>

                      <td className="p-4 text-slate-600">
                        {student.email}
                      </td>

                      <td className="p-4 text-slate-600">
                        {student.mobile}
                      </td>

                      <td className="p-4 text-slate-600">
                        {student.course}
                      </td>

                      <td className="p-4 text-slate-600">
                        {student.city}, {student.state}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>

        <div className="mt-6">
          <a
            href="/"
            className="inline-block rounded-lg bg-blue-600 px-5 py-3 text-white font-medium hover:bg-blue-700"
          >
            ← Back to Registration
          </a>
        </div>

      </div>
    </main>
  );
}
