from sentence_transformers import SentenceTransformer, util

# Load model once
model = SentenceTransformer('all-MiniLM-L6-v2')

def calculate_similarity(resume_text, job_description):
    try:
        if not resume_text or not job_description:
            return 0.0

        emb1 = model.encode(resume_text, convert_to_tensor=True)
        emb2 = model.encode(job_description, convert_to_tensor=True)

        similarity = util.pytorch_cos_sim(emb1, emb2)

        return float(similarity.item())

    except Exception as e:
        print("Error in similarity:", e)
        return 0.0