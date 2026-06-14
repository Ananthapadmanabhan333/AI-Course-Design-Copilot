from agents.state import CourseState
import time

def curriculum_architect_node(state: CourseState) -> CourseState:
    """
    Designs the module structure and topic hierarchy based on the persona and constraints.
    (Mocked for MVP)
    """
    print("--- CURRICULUM ARCHITECT AGENT ---")
    
    # Mocking AI reasoning delay
    time.sleep(1)
    
    # Mocked Curriculum Generation
    modules = [
        {
            "id": "m1",
            "title": "Module 1: Introduction to AI",
            "topics": ["History of AI", "What is Machine Learning?", "AI vs Data Science"]
        },
        {
            "id": "m2",
            "title": "Module 2: Linear Regression",
            "topics": ["Simple Linear Regression", "Cost Function", "Gradient Descent"]
        }
    ]
    
    topic_graph = {
        "History of AI": [],
        "What is Machine Learning?": ["History of AI"],
        "AI vs Data Science": ["What is Machine Learning?"],
        "Simple Linear Regression": ["What is Machine Learning?"],
        "Cost Function": ["Simple Linear Regression"],
        "Gradient Descent": ["Cost Function"]
    }
    
    return {
        **state,
        "current_agent": "CurriculumArchitect",
        "modules": modules,
        "topic_graph": topic_graph
    }
