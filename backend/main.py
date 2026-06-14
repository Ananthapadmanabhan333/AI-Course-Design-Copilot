from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

import sys
import os

# Add the root directory to PYTHONPATH so agents module can be imported
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from agents.graph import create_course_generation_graph

app = FastAPI(title="CourseMind AI Backend", version="1.0.0")

# Initialize LangGraph
course_graph = create_course_generation_graph()

# Enable CORS for the Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from pydantic import BaseModel

class CourseRequest(BaseModel):
    prompt: str
    constraints: dict = {}

@app.get("/")
def read_root():
    return {"message": "Welcome to CourseMind AI API"}

@app.post("/api/v1/courses/generate")
def generate_course(request: CourseRequest):
    initial_state = {
        "educator_prompt": request.prompt,
        "constraints": request.constraints,
        "learner_persona": {},
        "prerequisites": [],
        "modules": [],
        "topic_graph": {},
        "learning_outcomes": [],
        "module_outcomes": {},
        "current_agent": "start",
        "errors": []
    }
    
    # Run the graph synchronously for now
    result_state = course_graph.invoke(initial_state)
    
    return {
        "status": "success",
        "data": {
            "persona": result_state.get("learner_persona"),
            "modules": result_state.get("modules"),
            "topic_graph": result_state.get("topic_graph")
        }
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
