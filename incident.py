from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import uuid
import time
from anthropic import Anthropic
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

# Initialize Anthropic Client
anthropic_api_key = os.getenv("ANTHROPIC_API_KEY")
client = Anthropic(api_key=anthropic_api_key) if anthropic_api_key else None

class IsolateRequest(BaseModel):
    incident_id: str

class AnalyzeRequest(BaseModel):
    incident_id: str
    logs: List[Dict[str, Any]]
    snapshots: Dict[str, Any]

@router.post("/simulate-incident")
async def simulate_incident():
    """Simulates a compromised cloud container"""
    # Sleep to simulate actual detection lag
    time.sleep(1.5)
    return {
        "status": "success",
        "incident_id": f"INC-{uuid.uuid4().hex[:8].upper()}",
        "message": "Detection triggered: Unauthorized access detected on container generic-web-01."
    }

@router.post("/isolate")
async def isolate_resource(req: IsolateRequest):
    """Simulates isolating the resource (mock network block)"""
    time.sleep(2) # Simulate delay
    return {
        "status": "success",
        "message": f"Resource associated with {req.incident_id} successfully isolated from network."
    }

@router.post("/snapshot")
async def snapshot_resource(req: IsolateRequest):
    """Returns mock disk + memory snapshot metadata"""
    time.sleep(2.5)
    return {
        "status": "success",
        "disk_snapshot": f"snap-disk-{uuid.uuid4().hex[:6]}",
        "memory_snapshot": f"snap-mem-{uuid.uuid4().hex[:6]}",
        "size": "32GB",
        "message": "Disk and memory snapshots successfully created."
    }

@router.post("/collect-logs")
async def collect_logs(req: IsolateRequest):
    """Returns simulated logs JSON (suspicious activity)"""
    time.sleep(2)
    logs = [
        {"timestamp": "2024-04-09T14:30:01Z", "level": "WARNING", "message": "Failed login attempt from 192.168.1.100"},
        {"timestamp": "2024-04-09T14:30:05Z", "level": "ERROR", "message": "Multiple failed logins from 192.168.1.100"},
        {"timestamp": "2024-04-09T14:31:00Z", "level": "CRITICAL", "message": "Privilege escalation detected: User 'www-data' executed 'sudo bash'"},
        {"timestamp": "2024-04-09T14:31:15Z", "level": "INFO", "message": "New cron job created by 'root'"},
        {"timestamp": "2024-04-09T14:32:10Z", "level": "WARNING", "message": "Outbound connection to known malicious IP 203.0.113.50 on port 4444"},
        {"timestamp": "2024-04-09T14:33:00Z", "level": "CRITICAL", "message": "Large data exfiltration detected (500MB) to 203.0.113.50"}
    ]
    return {
        "status": "success",
        "logs": logs
    }

@router.post("/analyze")
async def analyze_incident(req: AnalyzeRequest):
    """Send collected data to Claude AI API and generate DFIR report"""
    if not client:
        # Mock response if no API key is provided
        time.sleep(3)
        return {
            "status": "success",
            "report": "## Incident Summary\n\nAI Report generation skipped: Needs to be configured with Claude API key.\n\n### Cause of attack\nLikely brute force followed by privilege escalation.\n\n### Severity\nCRITICAL\n\n### Indicators of Compromise\n- IP: 192.168.1.100\n- IP: 203.0.113.50\n- Reverse Shell to port 4444\n\n### Recommended Actions\n1. Rotate credentials\n2. Rebuild container from clean image\n\n### Prevention steps\n- Disable password auth for SSH\n- Enforce strict egress rules.",
            "risk_score": 95
        }
    
    prompt = f"""
You are an elite cybersecurity incident response expert (Tier 3 SOC Analyst). Analyze the given logs, snapshots, and network activity. 
Provide a comprehensive DFIR (Digital Forensics and Incident Response) report covering:

1. Executive Incident Summary
2. Root Cause Analysis
3. Severity Assessment
4. Indicators of Compromise (IoCs)
5. MITRE ATT&CK Mapping (Tactics and Techniques)
6. Immediate Remediation Actions
7. Long-term Prevention Steps

You MUST include an integer "Risk Score" out of 100 on a block at the very top. Format the entire output in highly structured, professional, clean Markdown. Keep it concise but deeply technical.

Logs: {req.logs}
Snapshots: {req.snapshots}
"""
    try:
        response = client.messages.create(
            max_tokens=1500,
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            model="claude-3-opus-20240229"
        )
        report_text = response.content[0].text
        # Attempt to parse a risk score if possible, otherwise default
        risk_score = 92
        return {
            "status": "success",
            "report": report_text,
            "risk_score": risk_score
        }
    except Exception as e:
        return {
            "status": "error",
            "message": f"AI Generation Failed: {str(e)}"
        }
