import React, { useState } from "react";
import axios from "axios";

function App() {
  const [page, setPage] = useState("home");

  const [candidateName, setCandidateName] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [file, setFile] = useState(null);
  const [candidateScore, setCandidateScore] = useState(null);
  const [candidateMessage, setCandidateMessage] = useState("");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRecruiterLoggedIn, setIsRecruiterLoggedIn] = useState(false);
  const [recruiterError, setRecruiterError] = useState("");
  const [candidates, setCandidates] = useState([]);

  const handleCandidateApply = async () => {
    if (!candidateName || !jobDesc || !file) {
      setCandidateMessage("Please fill all fields and upload a resume.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", candidateName);
      formData.append("job_description", jobDesc);
      formData.append("resume", file);

      const res = await axios.post("http://127.0.0.1:5001/candidate/apply", formData);

      setCandidateScore(res.data.score);
      setCandidateMessage("Application submitted successfully.");
    } catch (error) {
      console.error(error);
      setCandidateMessage("Upload failed. Please check backend.");
    }
  };

  const handleRecruiterLogin = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:5001/recruiter/login", {
        username,
        password,
      });

      if (res.data.success) {
        setIsRecruiterLoggedIn(true);
        setRecruiterError("");
        fetchRecruiterResults();
      }
    } catch (error) {
      console.error(error);
      setRecruiterError("Invalid username or password.");
    }
  };

  const fetchRecruiterResults = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5001/recruiter/results");
      setCandidates(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const goHome = () => {
    setPage("home");
    setCandidateScore(null);
    setCandidateMessage("");
    setRecruiterError("");
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <h1 style={styles.title}>ATS</h1>
        <p style={styles.subtitle}>AI Engineer Resume Screening Portal</p>

        {page === "home" && (
          <div style={styles.homeButtons}>
            <button style={styles.primaryButton} onClick={() => setPage("candidate")}>
              Candidate Login
            </button>
            <button style={styles.secondaryButton} onClick={() => setPage("recruiter")}>
              Recruiter Login
            </button>
          </div>
        )}

        {page === "candidate" && (
          <div style={styles.card}>
            <button style={styles.backButton} onClick={goHome}>← Back</button>
            <h2 style={styles.sectionTitle}>Candidate Portal</h2>

            <input
              type="text"
              placeholder="Candidate Name"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              style={styles.input}
            />

            <textarea
              placeholder="Paste AI Engineer Job Description"
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              style={styles.textarea}
            />

            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              style={styles.fileInput}
            />

            <button style={styles.primaryButton} onClick={handleCandidateApply}>
              Submit Application
            </button>

            {candidateMessage && <p style={styles.infoText}>{candidateMessage}</p>}

            {candidateScore !== null && (
              <div style={styles.scoreBox}>
                <span style={styles.scoreLabel}>Your ATS Score</span>
                <span style={styles.scoreValue}>{candidateScore}%</span>
              </div>
            )}
          </div>
        )}

        {page === "recruiter" && !isRecruiterLoggedIn && (
          <div style={styles.card}>
            <button style={styles.backButton} onClick={goHome}>← Back</button>
            <h2 style={styles.sectionTitle}>Recruiter Login</h2>

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />

            <button style={styles.primaryButton} onClick={handleRecruiterLogin}>
              Login
            </button>

            {recruiterError && <p style={styles.errorText}>{recruiterError}</p>}

            <p style={styles.hintText}>
              Demo recruiter credentials: admin / admin123
            </p>
          </div>
        )}

        {page === "recruiter" && isRecruiterLoggedIn && (
          <div style={styles.cardWide}>
            <button
              style={styles.backButton}
              onClick={() => {
                setIsRecruiterLoggedIn(false);
                goHome();
              }}
            >
              ← Logout
            </button>

            <h2 style={styles.sectionTitle}>Recruiter Dashboard</h2>

            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Score</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((c) => (
                  <tr key={c.id}>
                    <td style={styles.td}>{c.id}</td>
                    <td style={styles.td}>{c.name}</td>
                    <td style={styles.td}>{c.score.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #081221 0%, #10203f 45%, #17355d 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
  },
  overlay: {
    width: "100%",
    maxWidth: "950px",
  },
  title: {
    textAlign: "center",
    fontSize: "58px",
    color: "#7ef9cf",
    margin: 0,
    fontWeight: "800",
    letterSpacing: "1px",
  },
  subtitle: {
    textAlign: "center",
    color: "#dce8ff",
    marginTop: "10px",
    marginBottom: "28px",
    fontSize: "18px",
  },
  homeButtons: {
    display: "flex",
    justifyContent: "center",
    gap: "18px",
    flexWrap: "wrap",
  },
  card: {
    background: "rgba(15, 23, 40, 0.95)",
    border: "1px solid rgba(126, 249, 207, 0.22)",
    borderRadius: "18px",
    padding: "24px",
    maxWidth: "500px",
    margin: "0 auto",
    boxShadow: "0 14px 40px rgba(0, 0, 0, 0.35)",
  },
  cardWide: {
    background: "rgba(15, 23, 40, 0.95)",
    border: "1px solid rgba(126, 249, 207, 0.22)",
    borderRadius: "18px",
    padding: "24px",
    maxWidth: "850px",
    margin: "0 auto",
    boxShadow: "0 14px 40px rgba(0, 0, 0, 0.35)",
  },
  sectionTitle: {
    color: "#ffffff",
    marginBottom: "16px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "14px",
    borderRadius: "10px",
    border: "1px solid #33517f",
    background: "#0d1729",
    color: "#ffffff",
    fontSize: "15px",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    minHeight: "110px",
    padding: "14px",
    marginBottom: "14px",
    borderRadius: "10px",
    border: "1px solid #33517f",
    background: "#0d1729",
    color: "#ffffff",
    fontSize: "15px",
    boxSizing: "border-box",
  },
  fileInput: {
    width: "100%",
    color: "#dce8ff",
    marginBottom: "18px",
  },
  primaryButton: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(90deg, #7ef9cf, #42d4ff)",
    color: "#08111f",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "8px",
  },
  secondaryButton: {
    width: "260px",
    padding: "14px",
    border: "1px solid #7ef9cf",
    borderRadius: "12px",
    background: "transparent",
    color: "#7ef9cf",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
  },
  backButton: {
    background: "transparent",
    color: "#7ef9cf",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    marginBottom: "10px",
  },
  scoreBox: {
    marginTop: "18px",
    padding: "16px",
    borderRadius: "12px",
    background: "#0d1729",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#fff",
  },
  scoreLabel: {
    fontSize: "18px",
  },
  scoreValue: {
    fontSize: "28px",
    fontWeight: "800",
    color: "#7ef9cf",
  },
  infoText: {
    color: "#cfe3ff",
    marginTop: "12px",
    textAlign: "center",
  },
  errorText: {
    color: "#ff8f8f",
    marginTop: "12px",
    textAlign: "center",
  },
  hintText: {
    color: "#b9cceb",
    marginTop: "14px",
    fontSize: "14px",
    textAlign: "center",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "12px",
  },
  th: {
    background: "#162540",
    color: "#7ef9cf",
    padding: "12px",
    borderBottom: "1px solid #294265",
  },
  td: {
    padding: "12px",
    textAlign: "center",
    color: "#eaf2ff",
    borderBottom: "1px solid #243552",
  },
};

export default App;