from typing import TypedDict, List, Dict, Any, Optional

class CourseState(TypedDict):
    """
    The state of the CourseMind AI multi-agent workflow.
    """
    # Inputs
    educator_prompt: str
    constraints: Dict[str, Any]
    
    # Context Analyzer Outputs
    learner_persona: Dict[str, Any]
    prerequisites: List[str]
    
    # Curriculum Architect Outputs
    modules: List[Dict[str, Any]]
    topic_graph: Dict[str, Any]  # Simplified representation of the DAG
    
    # Learning Outcomes Engineer Outputs
    learning_outcomes: List[str]
    module_outcomes: Dict[str, List[str]]
    
    # System Status
    current_agent: str
    errors: List[str]
