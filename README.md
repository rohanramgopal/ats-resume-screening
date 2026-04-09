# 🚀 ATS - AI Resume Screening System

An AI-powered Applicant Tracking System (ATS) designed to evaluate resumes for AI Engineer roles using NLP and semantic similarity.

## 🌟 Features
- Resume upload (PDF)
- AI-based scoring (50–100)
- Keyword + semantic matching
- Candidate view (own score)
- Recruiter dashboard (all candidates)

## 🧠 How It Works
1. Extract text from resume (PyPDF2)
2. Convert resume + job description into vectors (BERT)
3. Compute similarity (cosine similarity)
4. Add keyword boost for AI skills
5. Final score between 50–100

## 🏗️ Tech Stack
Frontend: React (Vite), Axios  
Backend: Flask, SQLite  
AI: Sentence Transformers (BERT)

## ⚙️ Run

### Backend
cd backend  
source venv/bin/activate  
python app.py  

### Frontend
cd frontend  
npm install  
npm run dev  

## 🔐 Recruiter Login
username: admin  
password: admin123  

## 👨‍💻 Author
Rohan Ramgopal  
https://github.com/rohanramgopal
