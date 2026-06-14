from langgraph.graph import StateGraph, END
from agents.state import CourseState
from agents.nodes.context_analyzer import context_analyzer_node
from agents.nodes.curriculum_architect import curriculum_architect_node

from agents.nodes.learning_outcomes_engineer import learning_outcomes_engineer_node
from agents.nodes.student_cognition_simulator import student_cognition_simulator_node
from agents.nodes.assessment_designer import assessment_designer_node

def create_course_generation_graph():
    """
    Creates and compiles the LangGraph workflow for autonomous course design.
    """
    # 1. Initialize Graph
    workflow = StateGraph(CourseState)
    
    # 2. Add Nodes
    workflow.add_node("context_analyzer", context_analyzer_node)
    workflow.add_node("curriculum_architect", curriculum_architect_node)
    workflow.add_node("learning_outcomes_engineer", learning_outcomes_engineer_node)
    workflow.add_node("student_cognition_simulator", student_cognition_simulator_node)
    workflow.add_node("assessment_designer", assessment_designer_node)
    
    # 3. Add Edges (Linear for MVP)
    workflow.set_entry_point("context_analyzer")
    workflow.add_edge("context_analyzer", "curriculum_architect")
    workflow.add_edge("curriculum_architect", "learning_outcomes_engineer")
    workflow.add_edge("learning_outcomes_engineer", "student_cognition_simulator")
    workflow.add_edge("student_cognition_simulator", "assessment_designer")
    workflow.add_edge("assessment_designer", END)
    
    # 4. Compile Graph
    app = workflow.compile()
    
    return app
