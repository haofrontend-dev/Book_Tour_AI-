from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List
import logging
from app.services.llm_service import llm_service
import torch

# Configure Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("api")

app = FastAPI(title="Nha Trang Tour AI Assistant API")

# Data Models
class ChatRequest(BaseModel):
    message: str
    history_id: Optional[str] = None # Placeholder for potential DB session ID

class ChatResponse(BaseModel):
    response: str
    history_id: Optional[str] = None

# In-memory history storage for MVP (Not production ready)
# Dictionary mapping session_id (str) to chat_history_ids (tensor)
active_sessions = {}

@app.get("/")
def read_root():
    return {"status": "online", "message": "Nha Trang Tour AI Backend is running"}

@app.post("/api/chat", response_model=ChatResponse)
def chat_endpoint(request: ChatRequest):
    user_input = request.message
    session_id = request.history_id or "default_session"
    
    logger.info(f"Received message: {user_input} [Session: {session_id}]")

    if not user_input:
         raise HTTPException(status_code=400, detail="Message cannot be empty")

    # Retrieve history
    history_ids = active_sessions.get(session_id)

    # Generate response
    response_text, new_history_ids = llm_service.generate_response(user_input, history_ids)
    
    # Update history (simple in-memory)
    # WARNING: This will grow indefinitely in memory. For Phase 1 MVP only.
    active_sessions[session_id] = new_history_ids

    return ChatResponse(response=response_text, history_id=session_id)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
