from fastapi import FastAPI
from dotenv import load_dotenv
import os

load_dotenv()
api= os.environ.get("API_KEY")

app = FastAPI()

@app.get("/")
def hello():
    return {"{{token}}": api}