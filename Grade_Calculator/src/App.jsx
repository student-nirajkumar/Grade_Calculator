import { useState } from "react";

const GRADE_SCALE = [
  { min: 90, grade: "A+", label: "Outstanding", color: "#22c55e", bg: "#14532d" },
  { min: 80, grade: "A",  label: "Excellent",   color: "#86efac", bg: "#166534" },
  { min: 70, grade: "B",  label: "Good",        color: "#60a5fa", bg: "#1e3a5f" },
  { min: 60, grade: "C",  label: "Average",     color: "#fbbf24", bg: "#78350f" },
  { min: 50, grade: "D",  label: "Below Avg",   color: "#fb923c", bg: "#7c2d12" },
  { min: 0,  grade: "F",  label: "Fail",        color: "#f87171", bg: "#7f1d1d" },
];

function getGrade(avg) {
  return GRADE_SCALE.find(g => avg >= g.min) || GRADE_SCALE[GRADE_SCALE.length - 1];
}

const DEFAULT_SUBJECTS = [
  { name: "Mathematics", marks: "" },
  { name: "Physics", marks: "" },
  { name: "Chemistry", marks: "" },
  { name: "English", marks: "" },
  { name: "Computer Science", marks: "" },
];

export default function GradeCalculator() {
  const [subjects, setSubjects] = useState(DEFAULT_SUBJECTS);
  const [newSubject, setNewSubject] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function updateMarks(i, val) {
    setSubjects(s => s.map((sub, idx) => idx === i ? { ...sub, marks: val } : sub));
    setResult(null);
  }

  function updateName(i, val) {
    setSubjects(s => s.map((sub, idx) => idx === i ? { ...sub, name: val } : sub));
  }

  function addSubject() {
    if (!newSubject.trim()) return;
    setSubjects(s => [...s, { name: newSubject.trim(), marks: "" }]);
    setNewSubject("");
  }

  function removeSubject(i) {
    if (subjects.length <= 1) return;
    setSubjects(s => s.filter((_, idx) => idx !== i));
    setResult(null);
  }

  function calculate() {
    setError("");
    for (const sub of subjects) {
      const m = parseFloat(sub.marks);
      if (sub.marks === "" || isNaN(m) || m < 0 || m > 100) {
        setError(`Invalid marks for "${sub.name}". Enter a value between 0 and 100.`);
        return;
      }
    }
    const marks = subjects.map(s => parseFloat(s.marks));
    const total = marks.reduce((a, b) => a + b, 0);
    const avg = total / subjects.length;
    setResult({ total, avg, grade: getGrade(avg), marks, count: subjects.length });
  }

  function reset() {
    setSubjects(DEFAULT_SUBJECTS);
    setResult(null);
    setError("");
  }

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", fontFamily: "'Segoe UI', sans-serif", padding: "24px 16px" }}>
      <div style={{ maxWidth: 560, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 44, marginBottom: 8 }}>📚</div>
          <h1 style={{ color: "#f1f5f9", fontSize: 26, fontWeight: 800, margin: 0 }}>Grade Calculator</h1>
          <p style={{ color: "#94a3b8", fontSize: 14, margin: "6px 0 0" }}>Enter marks out of 100 for each subject</p>
        </div>

        {/* Input card */}
        <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 20, padding: 24, border: "1px solid rgba(148,163,184,0.15)", marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Subjects ({subjects.length})</span>
            <button onClick={reset} style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, padding: "5px 12px", color: "#f87171", fontSize: 12, cursor: "pointer" }}>Reset</button>
          </div>

          {subjects.map((sub, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "center" }}>
              <input
                value={sub.name}
                onChange={e => updateName(i, e.target.value)}
                style={{ flex: 2, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(148,163,184,0.2)", borderRadius: 10, padding: "10px 14px", color: "#e2e8f0", fontSize: 14, outline: "none" }}
              />
              <input
                type="number"
                min="0"
                max="100"
                value={sub.marks}
                onChange={e => updateMarks(i, e.target.value)}
                placeholder="0-100"
                style={{ flex: 1, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(148,163,184,0.2)", borderRadius: 10, padding: "10px 14px", color: "#e2e8f0", fontSize: 14, outline: "none", textAlign: "center", fontWeight: 700 }}
              />
              <button onClick={() => removeSubject(i)} style={{ background: "rgba(239,68,68,0.1)", border: "none", borderRadius: 8, padding: "8px 12px", color: "#f87171", fontSize: 16, cursor: "pointer", flexShrink: 0 }}>×</button>
            </div>
          ))}

          {/* Add subject */}
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <input
              value={newSubject}
              onChange={e => setNewSubject(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addSubject()}
              placeholder="Add subject..."
              style={{ flex: 1, background: "rgba(99,102,241,0.1)", border: "1px dashed rgba(99,102,241,0.4)", borderRadius: 10, padding: "10px 14px", color: "#a5b4fc", fontSize: 14, outline: "none" }}
            />
            <button onClick={addSubject} style={{ background: "rgba(99,102,241,0.2)", border: "1px solid rgba(99,102,241,0.4)", borderRadius: 10, padding: "10px 16px", color: "#a5b4fc", fontSize: 14, cursor: "pointer" }}>+ Add</button>
          </div>
        </div>

        {error && (
          <div style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10, padding: "12px 16px", color: "#fca5a5", fontSize: 13, marginBottom: 16, textAlign: "center" }}>{error}</div>
        )}

        <button onClick={calculate} style={{ width: "100%", background: "linear-gradient(135deg,#6366f1,#4f46e5)", border: "none", borderRadius: 14, padding: "16px", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer", marginBottom: 24 }}>
          Calculate Grade →
        </button>

        {/* Result */}
        {result && (
          <div style={{ background: `${result.grade.bg}55`, border: `2px solid ${result.grade.color}44`, borderRadius: 20, padding: 28, textAlign: "center" }}>
            <div style={{ fontSize: 64, fontWeight: 900, color: result.grade.color, lineHeight: 1, marginBottom: 4 }}>{result.grade.grade}</div>
            <div style={{ color: result.grade.color, fontSize: 18, fontWeight: 600, marginBottom: 24, opacity: 0.85 }}>{result.grade.label}</div>

            <div style={{ display: "flex", gap: 16, justifyContent: "center", marginBottom: 24 }}>
              {[
                { label: "Total Marks", value: `${result.total} / ${result.count * 100}` },
                { label: "Average", value: `${result.avg.toFixed(1)}%` },
                { label: "Subjects", value: result.count },
              ].map(s => (
                <div key={s.label} style={{ background: "rgba(0,0,0,0.25)", borderRadius: 12, padding: "14px 20px", flex: 1 }}>
                  <div style={{ color: "#f1f5f9", fontWeight: 800, fontSize: 20 }}>{s.value}</div>
                  <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Per subject breakdown */}
            <div style={{ textAlign: "left" }}>
              <div style={{ color: "#94a3b8", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Subject Breakdown</div>
              {subjects.map((sub, i) => {
                const m = result.marks[i];
                const pct = m;
                const g = getGrade(pct);
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <span style={{ color: "#cbd5e1", fontSize: 13, flex: 1 }}>{sub.name}</span>
                    <div style={{ flex: 2, background: "rgba(255,255,255,0.08)", borderRadius: 99, height: 6, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: g.color, borderRadius: 99, transition: "width 0.5s" }} />
                    </div>
                    <span style={{ color: g.color, fontWeight: 700, fontSize: 13, minWidth: 32, textAlign: "right" }}>{m}</span>
                    <span style={{ color: g.color, fontSize: 11, fontWeight: 700, minWidth: 24, textAlign: "right" }}>{g.grade}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Grade scale legend */}
        <div style={{ marginTop: 24, background: "rgba(255,255,255,0.03)", borderRadius: 16, padding: 16 }}>
          <div style={{ color: "#64748b", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Grade Scale</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {GRADE_SCALE.map(g => (
              <span key={g.grade} style={{ background: `${g.bg}88`, border: `1px solid ${g.color}33`, borderRadius: 6, padding: "4px 10px", fontSize: 12, color: g.color, fontWeight: 600 }}>
                {g.grade} — {g.label} ({g.min}%+)
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
