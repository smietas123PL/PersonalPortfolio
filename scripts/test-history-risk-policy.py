import importlib.util
import pathlib
import unittest
spec=importlib.util.spec_from_file_location("policy", pathlib.Path(__file__).with_name("history-risk-policy.py"))
p=importlib.util.module_from_spec(spec)
spec.loader.exec_module(p)
class RiskPolicy(unittest.TestCase):
    def setUp(self):
        self.known={"Commit":p.INCIDENT_COMMIT,"File":p.INCIDENT_FILE,"RuleID":"synthetic-test","StartLine":2}
    def check(self, current, history, c, h, expected, blob=True):
        self.assertEqual(p.evaluate(current,history,c,h,lambda:blob).startswith("PASS "),expected)
    def test_exact_known(self): self.check([], [self.known],0,23,True)
    def test_clean(self): self.check([],[],0,0,True)
    def test_new_commit(self): self.check([], [dict(self.known,Commit="different")],0,23,False)
    def test_prefix_only(self): self.check([], [dict(self.known,Commit=p.INCIDENT_COMMIT[:12])],0,23,False)
    def test_new_path(self): self.check([], [dict(self.known,File="other.env")],0,23,False)
    def test_new_line(self): self.check([], [dict(self.known,StartLine=3)],0,23,False)
    def test_two_findings(self): self.check([], [self.known,self.known],0,23,False)
    def test_current(self): self.check([self.known],[self.known],23,23,False)
    def test_current_inconsistent(self): self.check([self.known],[],0,0,False)
    def test_scanner_error(self): self.check([], [self.known],0,1,False)
    def test_missing_report(self): self.check([],None,0,23,False)
    def test_zero_with_finding(self): self.check([], [self.known],0,0,False)
    def test_blob_mismatch(self): self.check([], [self.known],0,23,False,blob=False)
if __name__=="__main__": unittest.main(verbosity=2)
