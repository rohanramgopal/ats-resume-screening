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

## 🏗️ Architecture

```mermaid
flowchart TD

A[Candidate Browser] --> B[React Frontend - Vite]
R[Recruiter Browser] --> B

B --> C[Axios API Requests]
C --> D[Flask Backend API]

D --> E1[Candidate Apply API]
D --> E2[Recruiter Login API]
D --> E3[Recruiter Results API]

E1 --> F[Resume Upload]
F --> G[PDF Text Extraction - PyPDF2]

G --> H[AI Scoring Engine]

H --> I1[Sentence Transformer Model]
H --> I2[AI Keyword Matching]
H --> I3[Cosine Similarity]

I1 --> J[Final ATS Score 50-100]
I2 --> J
I3 --> J

J --> K[(SQLite Database)]

E3 --> K
K --> L[Ranked Candidate Results]

L --> B
B --> M[Candidate Score View]
B --> N[Recruiter Dashboard]

```
---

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
