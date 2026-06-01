import { useEffect, useMemo, useState } from "react";

const chapters = [
  { id: 1, name: "Functions and Limits", mcqs: 2 },
  { id: 2, name: "Differentiation", mcqs: 4 },
  { id: 3, name: "Integration", mcqs: 4 },
  { id: 4, name: "Analytic Geometry", mcqs: 3 },
  { id: 5, name: "Linear Programming", mcqs: 2 },
  { id: 6, name: "Conic Section", mcqs: 3 },
  { id: 7, name: "Vectors", mcqs: 2 },
];

const shortScheme = [
  { title: "Question 2", attempt: 8, chapters: { 1: 4, 2: 8 } },
  { title: "Question 3", attempt: 8, chapters: { 3: 7, 4: 5 } },
  { title: "Question 4", attempt: 9, chapters: { 5: 2, 6: 6, 7: 5 } },
];

const longScheme = [
  { q: "Q5", a: 1, b: 2, text: "Ch 1 + Ch 2" },
  { q: "Q6", a: 2, b: 3, text: "Ch 2 + Ch 3" },
  { q: "Q7", a: 3, b: 5, text: "Ch 3 + Ch 5" },
  { q: "Q8", a: 6, b: 4, text: "Ch 6 + Ch 4" },
  { q: "Q9", a: 6, b: 7, text: "Ch 6 + Ch 7" },
];

function getStatus(marks) {
  if (marks < 34) return ["Danger Zone", "Prepare more chapters", "#ef4444"];
  if (marks < 50) return ["Pass Possible", "But not fully safe", "#f59e0b"];
  if (marks < 70)
    return ["Good Preparation", "You are in safe area", "#22c55e"];
  if (marks < 90) return ["Excellent", "Strong paper coverage", "#06b6d4"];
  return ["Beast Mode", "Almost full paper covered", "#8b5cf6"];
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,system-ui,sans-serif;background:#07111f;color:#e5e7eb}
.app{min-height:100vh;padding:18px;background:
radial-gradient(circle at top left,#1d4ed855,transparent 35%),
radial-gradient(circle at top right,#7c3aed55,transparent 35%),
linear-gradient(135deg,#07111f,#111827)}
.wrap{max-width:1100px;margin:auto}
.header{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-bottom:18px}
.title h1{font-size:clamp(24px,4vw,42px);font-weight:900;letter-spacing:-1px}
.title p{color:#94a3b8;margin-top:4px;font-weight:600}
.reset{border:1px solid #334155;background:#0f172a;color:#e5e7eb;border-radius:14px;padding:12px 16px;font-weight:800;cursor:pointer}
.grid{display:grid;grid-template-columns:1fr 1.2fr;gap:16px}
.panel{background:#0f172acc;border:1px solid #334155;border-radius:26px;padding:18px;box-shadow:0 20px 60px #0005;backdrop-filter:blur(12px)}
.hero{min-height:260px;display:flex;flex-direction:column;justify-content:space-between}
.badge{display:inline-flex;width:max-content;padding:8px 12px;border-radius:999px;font-weight:900;font-size:12px;color:white}
.marks{font-size:78px;font-weight:900;line-height:.9;letter-spacing:-5px}
.marks span{font-size:24px;color:#94a3b8;letter-spacing:0}
.status h2{font-size:26px;margin-top:10px}
.status p{color:#94a3b8;font-weight:600;margin-top:5px}
.progress{height:13px;background:#1e293b;border-radius:999px;overflow:hidden;margin-top:18px;position:relative}
.fill{height:100%;border-radius:999px;transition:.35s}
.passline{position:absolute;left:34%;top:0;width:2px;height:100%;background:white}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}
.stat{background:#111c2f;border:1px solid #26364f;border-radius:18px;padding:14px}
.stat small{color:#94a3b8;font-weight:800;text-transform:uppercase;font-size:11px}
.stat b{display:block;font-size:28px;margin-top:3px}
.chapters{display:grid;gap:10px}
.chapter{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px;background:#111c2f;border:1px solid #26364f;border-radius:20px;padding:13px;transition:.2s}
.chapter.active{border-color:#60a5fa;background:#13284a}
.num{width:38px;height:38px;border-radius:14px;display:grid;place-items:center;background:#1e293b;font-weight:900;color:#93c5fd}
.chapter.active .num{background:#2563eb;color:white}
.info h3{font-size:15px}
.info p{font-size:12px;color:#94a3b8;margin-top:3px;font-weight:600}
.toggles{display:flex;gap:6px}
.toggles button{border:1px solid #334155;background:#0f172a;color:#94a3b8;border-radius:12px;padding:9px 10px;font-size:11px;font-weight:900;cursor:pointer}
.toggles button.on{color:white}
.toggles .mcq.on{background:#2563eb;border-color:#60a5fa}
.toggles .short.on{background:#16a34a;border-color:#4ade80}
.toggles .long.on{background:#d97706;border-color:#fbbf24}
.scheme{margin-top:16px;display:grid;grid-template-columns:1fr 1fr;gap:16px}
.scheme h2{font-size:18px;margin-bottom:10px}
.box{background:#0f172acc;border:1px solid #334155;border-radius:22px;padding:16px}
.row{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid #243044;color:#cbd5e1;font-size:14px}
.row:last-child{border-bottom:0}
.row b{color:white}
.available{color:#22c55e!important}
.not{color:#64748b!important}
.footer{text-align:center;color:#64748b;font-weight:700;margin-top:18px;font-size:13px}

@media(max-width:850px){
  .grid,.scheme{grid-template-columns:1fr}
  .marks{font-size:66px}
}
@media(max-width:560px){
  .app{padding:12px}
  .header{align-items:flex-start}
  .chapter{grid-template-columns:auto 1fr}
  .toggles{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr)}
  .toggles button{padding:12px 8px}
  .stats{grid-template-columns:1fr}
}
`;

export default function App() {
  const [selected, setSelected] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("math_analyser_v2")) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("math_analyser_v2", JSON.stringify(selected));
  }, [selected]);

  const toggle = (id, type) => {
    setSelected((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [type]: !prev[id]?.[type],
      },
    }));
  };

  const reset = () => {
    localStorage.removeItem("math_analyser_v2");
    setSelected({});
  };

  const result = useMemo(() => {
    const mcqMarks = chapters.reduce((sum, ch) => {
      return sum + (selected[ch.id]?.mcq ? ch.mcqs : 0);
    }, 0);

    const shortMarks = shortScheme.reduce((sum, group) => {
      let preparedQuestions = 0;

      Object.entries(group.chapters).forEach(([chapterId, questions]) => {
        if (selected[chapterId]?.short) {
          preparedQuestions += questions;
        }
      });

      return sum + Math.min(preparedQuestions, group.attempt) * 2;
    }, 0);

    const longParts = [];

    longScheme.forEach((q) => {
      if (selected[q.a]?.long) longParts.push(`${q.q}(a)`);
      if (selected[q.b]?.long) longParts.push(`${q.q}(b)`);
    });

    const longMarks = Math.min(longParts.length * 5, 30);

    return {
      mcqMarks,
      shortMarks,
      longMarks,
      longParts,
      total: mcqMarks + shortMarks + longMarks,
    };
  }, [selected]);

  const [label, sub, color] = getStatus(result.total);

  return (
    <>
      <style>{styles}</style>

      <main className="app">
        <div className="wrap">
          <div className="header">
            <div className="title">
              <h1>Math Part-II Analyser</h1>
              <p>Chapter-wise paper coverage calculator</p>
            </div>
            <button className="reset" onClick={reset}>
              Reset
            </button>
          </div>

          <section className="grid">
            <div className="panel hero">
              <div>
                <div className="badge" style={{ background: color }}>
                  Passing marks: 34%
                </div>

                <div className="status">
                  <h2>{label}</h2>
                  <p>{sub}</p>
                </div>
              </div>

              <div>
                <div className="marks" style={{ color }}>
                  {result.total}
                  <span> /100</span>
                </div>

                <div className="progress">
                  <div
                    className="fill"
                    style={{ width: `${result.total}%`, background: color }}
                  />
                  <div className="passline" />
                </div>

                <div className="stats">
                  <div className="stat">
                    <small>MCQs</small>
                    <b>{result.mcqMarks}/20</b>
                  </div>
                  <div className="stat">
                    <small>Short</small>
                    <b>{result.shortMarks}/50</b>
                  </div>
                  <div className="stat">
                    <small>Long</small>
                    <b>{result.longMarks}/30</b>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel">
              <div className="chapters">
                {chapters.map((ch) => {
                  const s = selected[ch.id] || {};
                  const active = s.mcq || s.short || s.long;

                  return (
                    <div
                      className={`chapter ${active ? "active" : ""}`}
                      key={ch.id}
                    >
                      <div className="num">{ch.id}</div>

                      <div className="info">
                        <h3>{ch.name}</h3>
                        <p>{ch.mcqs} MCQs in paper</p>
                      </div>

                      <div className="toggles">
                        <button
                          className={`mcq ${s.mcq ? "on" : ""}`}
                          onClick={() => toggle(ch.id, "mcq")}
                        >
                          MCQ
                        </button>

                        <button
                          className={`short ${s.short ? "on" : ""}`}
                          onClick={() => toggle(ch.id, "short")}
                        >
                          Short
                        </button>

                        <button
                          className={`long ${s.long ? "on" : ""}`}
                          onClick={() => toggle(ch.id, "long")}
                        >
                          Long
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="scheme">
            <div className="box">
              <h2>Short Question Scheme</h2>
              {shortScheme.map((g) => {
                let prepared = 0;

                Object.entries(g.chapters).forEach(([id, count]) => {
                  if (selected[id]?.short) prepared += count;
                });

                return (
                  <div className="row" key={g.title}>
                    <span>
                      <b>{g.title}</b> — attempt {g.attempt}
                    </span>
                    <span>{Math.min(prepared, g.attempt) * 2} marks</span>
                  </div>
                );
              })}
            </div>

            <div className="box">
              <h2>Long Question Scheme</h2>
              {longScheme.map((q) => {
                const ok = selected[q.a]?.long && selected[q.b]?.long;

                return (
                  <div className="row" key={q.q}>
                    <span>
                      <b>{q.q}</b> — {q.text}
                    </span>
                    <span className={ok ? "available" : "not"}>
                      {ok ? "Available" : "Not ready"}
                    </span>
                  </div>
                );
              })}

              <div className="row">
                <span>
                  <b>Attempt rule</b>
                </span>
                <span>Any 3 out of 5</span>
              </div>
            </div>
          </section>

          <div className="footer">
            MCQ = 1 mark · Short = 2 marks · Long = 5 marks per part
          </div>
        </div>
      </main>
    </>
  );
}
