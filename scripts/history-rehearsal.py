"""Disposable mirror only; no remote operations, credentials, or raw reports."""
import hashlib, json, os, pathlib, subprocess, sys
temp=pathlib.Path(sys.argv[1]).resolve()
runner=pathlib.Path(os.environ["RUNNER_TEMP"]).resolve()
assert temp.parent==runner and temp.name.startswith("pb4-history-")
mirror=temp/"mirror.git"
def git(*args):
    return subprocess.check_output(["git","-C",str(mirror),*args],stderr=subprocess.DEVNULL)
assert git("rev-parse","--is-bare-repository").strip()==b"true"
assert git("remote").strip()==b"origin"
assert git("remote","get-url","origin").decode().strip()==str(temp/"nonexistent-remote")
assert git("remote","get-url","--push","origin").decode().strip()==str(temp/"nonexistent-remote")
assert not (temp/"nonexistent-remote").exists()
def refs():
    return dict(line.split(" ",1) for line in git("for-each-ref","--format=%(refname) %(objectname)").decode().splitlines())
def listing(sha,exclude=False):
    data=git("ls-tree","-r","-z",sha)
    entries=[x for x in data.split(b"\0") if x]
    if exclude:
        entries=[x for x in entries if x.split(b"\t",1)[1]!=b".env.local"]
    return hashlib.sha256(b"\0".join(entries)).hexdigest()
def scan(label,expected):
    report=temp/(label+".json")
    with (temp/(label+".log")).open("wb") as out:
        r=subprocess.run(["gitleaks","git","--log-opts=--all","--redact=100","--exit-code","23","--report-format","json","--report-path",str(report)],cwd=mirror,stdout=out,stderr=out)
    findings=json.loads(report.read_text()) or []
    print(f"{label}: exit={r.returncode}; findings={len(findings)}",flush=True)
    assert r.returncode==expected
    if expected==23:
        assert findings and all(f.get("File")==".env.local" for f in findings), "Unexpected incident paths"
    else:
        assert not findings
# Same synthetic positive control and pinned scanner as mandatory CI.
fixture=temp/"positive-control"
fixture.mkdir()
(fixture/"sample.txt").write_text('token = "'+'ghp_'+'AbC9xY7qM2nP4rS6tU8vW0zK1lJ3hG5fD2aB'+'"\n')
with (temp/"positive.log").open("wb") as out:
    rc=subprocess.run(["gitleaks","dir",str(fixture),"--redact=100","--exit-code","23"],stdout=out,stderr=out).returncode
assert rc==23
print("PASS scanner positive control",flush=True)
before=refs()
assert all(x.startswith(("refs/heads/","refs/tags/","refs/pull/")) for x in before), "Unreviewed reference family"
assert before["refs/heads/work/pb4-web-imp-07"]=="b116b73f5b0a8dc81f6d857d4f6df1e0b79129ef"
assert before["refs/heads/work/pb4-web-imp-00"]=="5fb137926b2368bb16a7f7ea463b9fe241b427a6"
assert before["refs/heads/main"]=="f32ef3871ced8dc7d0b731f893c4acb9bbf261b0"
print("Captured refs: heads="+str(sum(k.startswith("refs/heads/") for k in before))+" tags="+str(sum(k.startswith("refs/tags/") for k in before))+" pull="+str(sum(k.startswith("refs/pull/") for k in before)),flush=True)
expected={k:listing(v,True) for k,v in before.items()}
original={k:git("rev-parse",v+"^{tree}").decode().strip() for k,v in before.items()}
scan("before",23)
# Only local temporary clone is rewritten. Origin points to nonexistent local path.
with (temp/"filter.log").open("wb") as out:
    result=subprocess.run(["git","filter-repo","--sensitive-data-removal","--no-fetch","--invert-paths","--path",".env.local"],cwd=mirror,stdout=out,stderr=out)
if result.returncode:
    message=(temp/"filter.log").read_text(errors="replace")
    for key in ["expected one remote, origin","expected freshly packed repo","does not look like a fresh clone","unrecognized arguments","fatal:"]:
        if key in message: print("Filter diagnostic: "+key,flush=True)
    raise SystemExit("Local filter failed; raw logs intentionally withheld")
# Some filter-repo modes retain the inert origin. Verify it and remove only config.
remaining=git("remote").strip()
if remaining:
    assert remaining==b"origin"
    assert git("remote","get-url","origin").decode().strip()==str(temp/"nonexistent-remote")
    assert git("remote","get-url","--push","origin").decode().strip()==str(temp/"nonexistent-remote")
    assert not (temp/"nonexistent-remote").exists()
    git("config","--remove-section","remote.origin")
assert not git("remote").strip()
print("PASS local filter exit and no configured remote",flush=True)
after=refs()
assert set(before)==set(after),"Unexpected ref creation/removal"
assert all(listing(v)==expected[k] for k,v in after.items()),"Unexpected tip content changes"
assert not git("log","--all","--format=%H","--",".env.local").strip()
assert not any(x.endswith(b" .env.local") for x in git("rev-list","--objects","--all").splitlines())
print("PASS all ref tips identical except removed root environment file; no reachable path history",flush=True)
for k in ["refs/heads/work/pb4-web-imp-07","refs/heads/work/pb4-web-imp-00","refs/heads/main","refs/heads/work/pb4-web-rel-01-ci"]:
    tree=git("rev-parse",after[k]+"^{tree}").decode().strip()
    if k!="refs/heads/main": assert tree==original[k]
    print("REHEARSAL "+k+" old="+before[k]+" new="+after[k]+" tree="+tree,flush=True)
print("Changed PR heads="+str(sum(k.startswith("refs/pull/") and k.endswith("/head") and before[k]!=after[k] for k in before)),flush=True)
scan("after",0)
print("PASS LOCAL REHEARSAL ONLY; remote refs and production not modified",flush=True)
