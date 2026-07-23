from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

# Show available models
for model in client.models.list():
    print(model.name)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "CareerMate AI Backend is Running"}

@app.get("/ask")
def ask(question: str):
    response = client.models.generate_content(
        model="gemini-3.5-flash",
        contents=question
    )
    return {"answer": response.text}