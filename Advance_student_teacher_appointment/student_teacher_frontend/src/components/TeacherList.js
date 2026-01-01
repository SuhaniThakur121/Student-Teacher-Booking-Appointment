import React, { useEffect, useState } from "react";
import axios from "axios";

function TeacherList() {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/teachers")
      .then(res => setTeachers(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Teachers</h2>
      <ul>
        {teachers.map(t => (
          <li key={t._id}>{t.name} - {t.subject}</li>
        ))}
      </ul>
    </div>
  );
}

export default TeacherList;
