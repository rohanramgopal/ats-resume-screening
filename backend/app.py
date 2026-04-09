from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
from sentence_transformers import SentenceTransformer, util
import PyPDF2

app = Flask(__name__)
CORS(app)

model = SentenceTransformer("all-MiniLM-L6-v2")

conn = sqlite3.connect("candidates.db", check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS candidates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    score REAL
)
""")
conn.commit()

RECRUITER_USERNAME = "admin"
RECRUITER_PASSWORD = "admin123"

AI_KEYWORDS = [
    "python",
    "machine learning",
    "deep learning",
    "nlp",
    "artificial intelligence",
    "ai",
    "tensorflow",
    "pytorch",
    "data science",
    "computer vision",
    "llm",
    "generative ai",
    "projects",
    "scikit-learn",
    "pandas",
    "numpy"
]


def extract_text(file):
    try:
        reader = PyPDF2.PdfReader(file)
        text = ""
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + " "
        return text.lower()
    except Exception as e:
        print("PDF read error:", e)
        return ""


def keyword_score(text):
    score = 0
    for word in AI_KEYWORDS:
        if word in text:
            score += 3
    return min(score, 20)


def calculate_final_score(resume_text, job_desc):
    if not resume_text.strip() or not job_desc.strip():
        return 50.0

    emb1 = model.encode(resume_text, convert_to_tensor=True)
    emb2 = model.encode(job_desc, convert_to_tensor=True)

    similarity = util.cos_sim(emb1, emb2).item()
    k_score = keyword_score(resume_text)

    final_score = 50 + (similarity * 30) + k_score
    final_score = max(50, min(100, final_score))

    return round(final_score, 2)


@app.route("/")
def home():
    return jsonify({"message": "ATS backend running"})


@app.route("/candidate/apply", methods=["POST"])
def candidate_apply():
    try:
        print("REQUEST HIT: /candidate/apply")
        print("FILES RECEIVED:", request.files)
        print("FORM RECEIVED:", request.form)

        file = request.files.get("resume")
        name = request.form.get("name", "").strip()
        job_desc = request.form.get("job_description", "").strip()

        if file is None:
            return jsonify({
                "success": False,
                "error": "No file received"
            }), 400

        if not name:
            return jsonify({
                "success": False,
                "error": "Candidate name is required"
            }), 400

        if not job_desc:
            return jsonify({
                "success": False,
                "error": "Job description is required"
            }), 400

        resume_text = extract_text(file)
        final_score = calculate_final_score(resume_text, job_desc)

        cursor.execute(
            "INSERT INTO candidates (name, score) VALUES (?, ?)",
            (name, final_score)
        )
        conn.commit()

        return jsonify({
            "success": True,
            "name": name,
            "score": final_score
        })

    except Exception as e:
        print("Apply error:", e)
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


@app.route("/recruiter/login", methods=["POST"])
def recruiter_login():
    try:
        data = request.get_json()
        username = data.get("username", "")
        password = data.get("password", "")

        if username == RECRUITER_USERNAME and password == RECRUITER_PASSWORD:
            return jsonify({
                "success": True,
                "message": "Login successful"
            })

        return jsonify({
            "success": False,
            "message": "Invalid credentials"
        }), 401

    except Exception as e:
        print("Recruiter login error:", e)
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


@app.route("/recruiter/results", methods=["GET"])
def recruiter_results():
    try:
        cursor.execute("SELECT id, name, score FROM candidates ORDER BY score DESC")
        rows = cursor.fetchall()

        results = []
        for row in rows:
            results.append({
                "id": row[0],
                "name": row[1],
                "score": row[2]
            })

        return jsonify(results)

    except Exception as e:
        print("Results error:", e)
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5001)