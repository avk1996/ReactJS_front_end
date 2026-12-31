import { useState } from "react";
import { toast } from "react-toastify";

const AddStudent = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [grade, setGrade] = useState("");

  const BACKEND_URL = import.meta.env.VITE_BASE_URL;
  const URI_PATH = import.meta.env.VITE_API_URI;
  const CONTEXT = import.meta.env.VITE_CONTEXT_PATH;
  const ADD_STUDENT = import.meta.env.VITE_PURPOSE_ADD_STUDENT;

  const addStudent = async (e) => {
    e.preventDefault();
    // console.log(firstName, " ", lastName, " ", grade);
    // console.log(BACKEND_URL, " ", CONTEXT, " ", URI_PATH, " ", ADD_STUDENT);
    const student = {
      firstName: firstName,
      lastName: lastName,
      standard: grade,
    };
    const submitStudentInfo = `${BACKEND_URL}/${CONTEXT}/${URI_PATH}/${ADD_STUDENT}`;
    try {
      const response = await fetch(submitStudentInfo, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(student),
      });
      if (response.ok) toast.success("Student added successfully!!");
      else toast.error("unable to add student " + response.status);
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-10 border border-indigo-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Add Student</h2>
        <form
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          onSubmit={addStudent}
        >
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              First Name
            </label>
            <input
              onChange={(e) => setFirstName(e.target.value)}
              value={firstName}
              type="text"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
              placeholder="Enter first name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Last Name
            </label>
            <input
              onChange={(e) => setLastName(e.target.value)}
              value={lastName}
              type="text"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
              placeholder="Enter last name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Class / Roll No.
            </label>
            <select
              required
              onChange={(e) => setGrade(e.target.value)}
              value={grade}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition bg-white"
            >
              <option value="">Select class</option>
              <option value="1">1st</option>
              <option value="2">2nd</option>
              <option value="3">3rd</option>
              <option value="4">4th</option>
              <option value="5">5th</option>
              <option value="6">6th</option>
            </select>
          </div>
          <div className="md:col-span-3">
            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 active:scale-95 transition shadow-md shadow-indigo-200"
            >
              + Add Student
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddStudent;
