"""Evaluate raw redacted scanner results; no scanner exclusion or secret output."""
import json
import pathlib
import subprocess
import sys

INCIDENT_COMMIT = "c87c6cb2da76e53749f0f16a7edfee4213764d3f"
INCIDENT_FILE = ".env.local"
INCIDENT_BLOB = "918235ec04f7e70e9c0ce70476b61c5e7f7cdaab"

def known_blob():
    return subprocess.check_output(
        ["git", "rev-parse", "--verify", INCIDENT_COMMIT + ":" + INCIDENT_FILE],
        stderr=subprocess.DEVNULL, text=True
    ).strip() == INCIDENT_BLOB

def evaluate(current, history, current_code, history_code, blob_check):
    # No exception for present-day files, errors, absent/invalid reports, or multiple findings.
    if not isinstance(current, list) or not isinstance(history, list):
        return "FAIL invalid report"
    if current_code != 0 or current:
        return "FAIL current tree"
    if history_code == 0 and not history:
        return "PASS clean history"
    if history_code != 23 or len(history) != 1:
        return "FAIL historical findings or scanner error"
    finding = history[0]
    if not isinstance(finding, dict):
        return "FAIL invalid finding"
    if (finding.get("Commit") != INCIDENT_COMMIT or finding.get("File") != INCIDENT_FILE
        or not isinstance(finding.get("RuleID"), str) or not finding["RuleID"].strip()
        or not isinstance(finding.get("StartLine"), int) or not 1 <= finding["StartLine"] <= 2):
        return "FAIL unexpected historical finding"
    if not blob_check():
        return "FAIL incident blob mismatch"
    return "PASS accepted historical risk (one finding; not clean history)"

def main():
    try:
        root=pathlib.Path(sys.argv[1])
        current_code,history_code=map(int,sys.argv[2:])
        current=json.loads((root/"current.json").read_text())
        history=json.loads((root/"history.json").read_text())
        print(f"current: exit={current_code}; findings={len(current) if isinstance(current,list) else 'invalid'}")
        print(f"history: exit={history_code}; findings={len(history) if isinstance(history,list) else 'invalid'}")
        result=evaluate(current,history,current_code,history_code,known_blob)
        print(result)
        return 0 if result.startswith("PASS ") else 1
    except Exception:
        print("FAIL unable to verify scanner report or immutable incident metadata")
        return 1

if __name__=="__main__":
    sys.exit(main())
