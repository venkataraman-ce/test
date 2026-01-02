 import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Courses from "./pages/courses";
import Course from "./pages/course";


 function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course/:id" element={<Course />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;