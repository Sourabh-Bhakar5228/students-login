import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import StudentList from "./components/Student";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/students" element={<StudentList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
