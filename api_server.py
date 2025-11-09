"""
BluePeak Market Intelligence API Server
FastAPI backend that wraps the Python research logic
"""

from fastapi import FastAPI, BackgroundTasks, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime
import uuid
import asyncio
import sys
import os

# Add current directory to Python path to ensure imports work
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# Import your existing research logic
try:
    from main import research_market_intelligence
    RESEARCH_AVAILABLE = True
except ImportError as e:
    print(f"Warning: Could not import research_market_intelligence: {e}")
    print("Server will run in mock mode. Please check your dependencies.")
    RESEARCH_AVAILABLE = False

    # Fallback mock function for testing
    def research_market_intelligence(question: str) -> Dict:
        return {
            "question": question,
            "report": f"# Mock Report\n\nThis is a test report for: {question}\n\nPlease install dependencies to enable real research.",
            "sources": ["https://example.com"],
            "num_sources_analyzed": 1,
            "search_queries_used": [question],
            "timestamp": datetime.utcnow().isoformat(),
            "confidence_score": 0.5,
            "status": "success"
        }

# Initialize FastAPI app
app = FastAPI(
    title="BluePeak Market Intelligence API",
    description="AI-powered market research API",
    version="1.0.0"
)

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for jobs (will be replaced with database later)
jobs_db: Dict[str, Dict[str, Any]] = {}
reports_db: Dict[str, Dict[str, Any]] = {}

# Pydantic models for request/response validation
class ResearchRequest(BaseModel):
    query: str

class ResearchJob(BaseModel):
    id: str
    query: str
    status: str
    progress: int
    created_at: str
    completed_at: Optional[str] = None
    error: Optional[str] = None

# Background task to run research
async def run_research_task(job_id: str, query: str):
    """
    Background task that runs the research and updates job status
    """
    try:
        # Update status to searching_market
        jobs_db[job_id]["status"] = "searching_market"
        jobs_db[job_id]["progress"] = 25
        
        await asyncio.sleep(1)  # Simulate progress
        
        # Update status to analyzing_competitors
        jobs_db[job_id]["status"] = "analyzing_competitors"
        jobs_db[job_id]["progress"] = 50
        
        await asyncio.sleep(1)  # Simulate progress
        
        # Update status to identifying_trends
        jobs_db[job_id]["status"] = "identifying_trends"
        jobs_db[job_id]["progress"] = 75
        
        # Call the actual research function
        result = research_market_intelligence(query)
        
        # Update status to generating_report
        jobs_db[job_id]["status"] = "generating_report"
        jobs_db[job_id]["progress"] = 90
        
        await asyncio.sleep(1)  # Simulate progress
        
        # Check if research was successful
        if result["status"] == "error":
            jobs_db[job_id]["status"] = "failed"
            jobs_db[job_id]["error"] = result.get("error_message", "Unknown error")
            jobs_db[job_id]["progress"] = 0
        else:
            # Store the report
            reports_db[job_id] = result
            
            # Update job to completed
            jobs_db[job_id]["status"] = "completed"
            jobs_db[job_id]["progress"] = 100
            jobs_db[job_id]["completed_at"] = datetime.utcnow().isoformat()
            
    except Exception as e:
        # Handle any unexpected errors
        jobs_db[job_id]["status"] = "failed"
        jobs_db[job_id]["error"] = str(e)
        jobs_db[job_id]["progress"] = 0


# API Endpoints

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "service": "BluePeak Market Intelligence API",
        "status": "running",
        "version": "1.0.0"
    }

@app.post("/api/research", response_model=ResearchJob)
async def create_research(request: ResearchRequest, background_tasks: BackgroundTasks):
    """
    Create a new research job
    """
    # Generate unique job ID
    job_id = str(uuid.uuid4())

    # Create job record
    job = {
        "id": job_id,
        "query": request.query,
        "status": "pending",
        "progress": 0,
        "created_at": datetime.utcnow().isoformat(),
        "completed_at": None,
        "error": None
    }

    # Store in database
    jobs_db[job_id] = job

    # Start background research task
    background_tasks.add_task(run_research_task, job_id, request.query)

    return job

@app.get("/api/research/history")
async def get_research_history():
    """
    Get all research jobs (for history page)
    """
    # Convert dict to list and sort by created_at (newest first)
    history = list(jobs_db.values())
    history.sort(key=lambda x: x["created_at"], reverse=True)

    return history

@app.get("/api/research/{job_id}", response_model=ResearchJob)
async def get_research_job(job_id: str):
    """
    Get the status of a research job
    """
    if job_id not in jobs_db:
        raise HTTPException(status_code=404, detail="Job not found")

    return jobs_db[job_id]

@app.get("/api/research/{job_id}/report")
async def get_research_report(job_id: str):
    """
    Get the full research report (only available when job is completed)
    """
    if job_id not in jobs_db:
        raise HTTPException(status_code=404, detail="Job not found")

    job = jobs_db[job_id]

    if job["status"] != "completed":
        raise HTTPException(
            status_code=400,
            detail=f"Report not ready. Current status: {job['status']}"
        )

    if job_id not in reports_db:
        raise HTTPException(status_code=404, detail="Report not found")

    # Get the raw report from backend
    raw_report = reports_db[job_id]

    # Transform to frontend format
    # Include both new sections format and legacy fields for backward compatibility

    # Parse the markdown report into readable paragraphs
    report_text = raw_report.get("report", "")
    # Split by double newlines to get paragraphs, filter out empty ones
    paragraphs = [p.strip() for p in report_text.split('\n\n') if p.strip()]

    frontend_report = {
        # New flexible sections format
        "sections": [
            {
                "id": "research-report-main",
                "title": "Research Report",
                "layout": "rich_text",
                "items": [{"description": para} for para in paragraphs[:10]],  # Limit to first 10 paragraphs
                "persona": "consultant"
            }
        ],
        # Legacy fields for backward compatibility
        "market_overview": {
            "size": "Analysis in progress",
            "growth_rate": "See report",
            "summary": raw_report.get("report", "")[:500] + "..."  # First 500 chars
        },
        "competitors": [],
        "opportunities": [],
        "challenges": [],
        "recommendation": {
            "decision": "enter",
            "confidence": raw_report.get("confidence_score", 0.0),
            "reasoning": "See full report for detailed analysis"
        },
        "sources": raw_report.get("sources", []),
        "confidence_score": raw_report.get("confidence_score", 0.0),
        "created_at": raw_report.get("timestamp", ""),
        "raw_report_markdown": raw_report.get("report", ""),
        "metadata": {
            "num_sources_analyzed": raw_report.get("num_sources_analyzed", 0),
            "search_queries_used": raw_report.get("search_queries_used", []),
            "timestamp": raw_report.get("timestamp", "")
        }
    }

    return frontend_report


# Run the server
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
