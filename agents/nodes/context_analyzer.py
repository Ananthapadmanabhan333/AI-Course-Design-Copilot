from agents.state import CourseState
import time

def context_analyzer_node(state: CourseState) -> CourseState:
    """
    Analyzes the educator's prompt and extracts context, constraints, and builds a learner persona.
    (Mocked for MVP)
    """
    print("--- CONTEXT ANALYZER AGENT ---")
    
    # Mocking AI reasoning delay
    time.sleep(1)
    
    prompt = state.get("educator_prompt", "")
    
    # Mocked Extraction Logic
    persona = {
        "level": "Undergraduate",
        "background": "Basic programming, no prior ML",
        "learning_style": "Visual and Project-based",
        "risk_factors": ["Math anxiety", "Abstract concept overload"]
    }
    
    prereqs = ["Python basics", "Algebra"]
    
    return {
        **state,
        "current_agent": "ContextAnalyzer",
        "learner_persona": persona,
        "prerequisites": prereqs
    }
