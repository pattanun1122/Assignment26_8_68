import { useState } from "react";

export default function GPAComponent() {
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");
  const [subjects, setSubjects] = useState<{subject: string, grade: string}[]>([]);
  const [gpa, setGpa] = useState<string | null>(null);

  const gradePoints: Record<string, number> = {
    A: 4.0,
    "B+": 3.5,
    B: 3.0,
    "C+": 2.5,
    C: 2.0,
    "D+": 1.5,
    D: 1.0,
    F: 0,
  };

  const addSubject = () => {
    if (!subject || !grade) return;
    setSubjects([...subjects, { subject, grade }]);
    setSubject("");
    setGrade("");
  };

  const removeSubject = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index));
  };

  const calculateGPA = () => {
    const validSubjects = subjects.filter((s) => s.grade !== "W");
    if (validSubjects.length === 0) return setGpa("0.00");

    const totalPoints = validSubjects.reduce(
      (acc, s) => acc + gradePoints[s.grade],
      0
    );

    setGpa((totalPoints / validSubjects.length).toFixed(2));
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2>📘 GPA Calculator</h2>
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <input
          placeholder="ชื่อวิชา"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <select value={grade} onChange={(e) => setGrade(e.target.value)}>
          <option value="">เกรด</option>
          <option value="A">A</option>
          <option value="B+">B+</option>
          <option value="B">B</option>
          <option value="C+">C+</option>
          <option value="C">C</option>
          <option value="D+">D+</option>
          <option value="D">D</option>
          <option value="F">F</option>
          <option value="W">W</option>
        </select>
        <button onClick={addSubject}>เพิ่มวิชา</button>
      </div>

      {/* ตารางแสดงวิชา */}
      <div style={{ marginBottom: "10px" }}>
        {subjects.map((s, index) => (
          <div key={index} style={{ display: "flex", justifyContent: "space-between", padding: "5px", border: "1px solid #ddd", marginBottom: "5px" }}>
            <span>{s.subject}</span>
            <span style={{ fontWeight: "bold", color: s.grade === "F" ? "red" : "black" }}>
              {s.grade}
            </span>
            <button onClick={() => removeSubject(index)}>ลบ</button>
          </div>
        ))}
      </div>

      <button onClick={calculateGPA} style={{ width: "100%", marginBottom: "10px" }}>
        คำนวณ GPA
      </button>

      {gpa !== null && (
        <div style={{ textAlign: "center", fontSize: "20px", fontWeight: "bold" }}>
          GPA = {gpa}
        </div>
      )}
    </div>
  );
}

