import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Student = () => {
  const BACKEND_URL = import.meta.env.VITE_BASE_URL;
  const CONTEXT = import.meta.env.VITE_CONTEXT_PATH;
  const URI_PATH = import.meta.env.VITE_API_URI;
  const PURPOSE = import.meta.env.VITE_PURPOSE_STUDENTS;

  const requestStudentsINFO = `${BACKEND_URL}/${CONTEXT}/${URI_PATH}/${PURPOSE}`;
  const [students, setStudents] = useState([]);

  useEffect(() => {
    // console.log(students);
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    // console.log(requestStudentsINFO);
    try {
      const response = await fetch(requestStudentsINFO, {
        method: "GET",
      });
      if (response.ok) {
        const studentText = await response.text();
        const data = studentText ? JSON.parse(studentText) : [];
        // console.log(JSON.stringify(data));
        setStudents(data);
      } else {
        toast.error("Unable to fetch students");
        toast.error("Unable to fetch students");
      }
    } catch (error) {
      console.log("Error: " + error);
    }
  };

  return (
    <>
      <button
        className="p-2 m-2 bg-amber-300 hover:bg-amber-600"
        onClick={fetchStudents}
      >
        show students
      </button>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-indigo-100">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">Students</h2>
          <span className="text-sm text-gray-500 bg-indigo-50 px-3 py-1 rounded-full">
            {students.length === 0 ? 0 : students.length} students
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-indigo-50 text-indigo-800 text-sm uppercase tracking-wide">
              <tr>
                <th className="px-6 py-3">#</th>
                <th className="px-6 py-3">First Name</th>
                <th className="px-6 py-3">Last Name</th>
                <th className="px-6 py-3">Class</th>
                <th className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {students.map((student, i) => {
                return (
                  <tr key={student.roll}>
                    <td>{i + 1}</td>
                    <td>{student.firstName}</td>
                    <td>{student.lastName}</td>
                    <td>{student.standard}</td>
                    <td>
                      <button>✏️</button>
                      <button>🎬</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Student;
