import { Route, Routes } from "react-router";
import NavBar from "./components/NavBar";
import AddStudent from "./components/AddStudent";
import Students from "./components/Students";
import About from "./components/About";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={1500} theme="colored" />
      <NavBar />
      <Routes>
        <Route path="/add_student" element={<AddStudent />} />
        <Route path="/" element={<Students />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;
