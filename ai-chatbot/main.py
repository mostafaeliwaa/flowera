from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from ai_engine import MarketingAnalyst
import pandas as pd
import io
import os

app = FastAPI(title="Marketing Campaign Chatbot")

# قراءة المفتاح من البيئة
API_KEY = os.getenv("GROQ_API_KEY")

@app.get("/")
def home():
    return {"status": "Online", "api_key_set": API_KEY is not None}

@app.post("/analyze")
async def analyze_endpoint(file: UploadFile = File(...), query: str = Form(...)):
    if not API_KEY:
        raise HTTPException(status_code=500, detail="API Key is missing on Server")
    
    try:
        contents = await file.read()
        df = pd.read_csv(io.BytesIO(contents))
        
        bot = MarketingAnalyst(API_KEY)
        result = bot.analyze(df, query)
        
        return {"result": result}
    except Exception as e:
        return {"error": str(e)}