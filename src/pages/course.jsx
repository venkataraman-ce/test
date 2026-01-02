import axios from "axios";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Course() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/courses")
      .then(r => setCourse(r.data.find(c => c._id === id)));
  }, []);

  const enroll = async () => {
    await axios.post(
      `http://localhost:5000/api/courses/enroll/${id}`,
      {},
      { headers: { authorization: localStorage.getItem("token") } }
    );
    alert("Enrolled");
  };

  if (!course) return null;

  return (
    <>
      <h2>{course.title}</h2>
      <button onClick={enroll}>Enroll</button>

      {course.lessons.map((l,i)=>(
        <div key={i}>
          <h4>{l.title}</h4>
          <iframe src={l.videoUrl} />
        </div>
      ))}
    </>
  );
}
