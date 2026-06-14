from agents.state import CourseState
import time

def learning_outcomes_engineer_node(state: CourseState) -> CourseState:
    """
    Generates Bloom-aligned learning outcomes based on the curriculum modules.
    (Mocked for MVP)
    """
    print("--- LEARNING OUTCOMES ENGINEER AGENT ---")
    
    time.sleep(1)
    
    modules = state.get("modules", [])
    
    outcomes = [
        "Understand the fundamental history and concepts of Artificial Intelligence.",
        "Differentiate between Machine Learning, Data Science, and traditional programming.",
        "Apply gradient descent to optimize a simple linear regression model."
    ]
    
    module_outcomes = {}
    if len(modules) >= 2:
        module_outcomes = {
            modules[0]["id"]: ["Define AI", "Explain ML fundamentals"],
            modules[1]["id"]: ["Calculate Cost Function", "Implement Gradient Descent"]
        }
    
    return {
        **state,
        "current_agent": "LearningOutcomesEngineer",
        "learning_outcomes": outcomes,
        "module_outcomes": module_outcomes
    }
