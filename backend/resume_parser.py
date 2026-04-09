import pdfplumber
from docx import Document

def extract_text(file_path):
    try:
        if file_path.endswith(".pdf"):
            text = ""
            with pdfplumber.open(file_path) as pdf:
                for page in pdf.pages:
                    content = page.extract_text()
                    if content:
                        text += content + "\n"
            return text.strip()

        elif file_path.endswith(".docx"):
            doc = Document(file_path)
            return "\n".join([para.text for para in doc.paragraphs]).strip()

    except Exception as e:
        print("Error parsing file:", e)

    return ""