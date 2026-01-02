import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/courses")
      .then(r => setCourses(r.data));
  }, []);

  return courses.map(c => (
    <div key={c._id}>
      <h3>{c.title}</h3>
      <Link to={`/course/${c._id}`}>View</Link>
    </div>
  ));
}
