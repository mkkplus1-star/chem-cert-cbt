#!/usr/bin/env python3
"""필기 데이터 무결성·해설 공백 검증 스크립트.

사용: python3 scripts/verify-explanations.py
검사 항목
  1. 모든 필기 데이터 파일(js/data-*.js)이 JSON으로 파싱되는지
  2. 회차별 문항번호 연속(n = 1..N), 보기 4개, 정답 1~4, 과목번호 유효
  3. 해설(e) 공백 건수  — 환경·위생 4종목(wi·da·su·pw)은 0건이어야 함
  4. 문항·보기가 참조하는 이미지 파일이 실제로 있는지
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS_DIR = os.path.join(ROOT, "js")
FILES = ["gj", "sa", "hg", "gs", "ry", "ng", "jy", "wi", "da", "su", "pw"]
MUST_BE_FULL = {"wi", "da", "su", "pw"}   # 해설 공백 0건이어야 하는 종목

PAT = re.compile(r"window\.CC_[A-Z0-9_]+_ROUNDS\s*=\s*(\[.*\])\s*;?\s*$", re.S)


def load(cert):
    path = os.path.join(JS_DIR, "data-%s.js" % cert)
    src = open(path, encoding="utf-8").read()
    m = PAT.search(src)
    if not m:
        raise SystemExit("%s: window.CC_*_ROUNDS 배열을 찾지 못했습니다" % path)
    return json.loads(m.group(1))


def main():
    total = 0
    total_empty = 0
    problems = []
    for cert in FILES:
        rounds = load(cert)
        q_total = q_empty = 0
        for r in rounds:
            sub_ids = {x["id"] for x in r["subs"]} if r.get("subs") else None
            for i, q in enumerate(r["qs"], 1):
                q_total += 1
                if q["n"] != i:
                    problems.append("%s %s: 문항번호 불연속 (%d번째에 n=%s)" % (cert, r["id"], i, q["n"]))
                if sub_ids is not None and q["s"] not in sub_ids:
                    problems.append("%s %s #%s: 과목번호 범위 밖" % (cert, r["id"], q["n"]))
                if len(q["o"]) != 4:
                    problems.append("%s %s #%s: 보기 %d개" % (cert, r["id"], q["n"], len(q["o"])))
                if not (1 <= q["a"] <= 4):
                    problems.append("%s %s #%s: 정답 %s" % (cert, r["id"], q["n"], q["a"]))
                if not str(q.get("e", "")).strip():
                    q_empty += 1
                for im in re.findall(r"\[\[IMG:([^\]]+)\]\]", q["q"] + " " + " ".join(q["o"])):
                    if not os.path.exists(os.path.join(ROOT, im)):
                        problems.append("%s %s #%s: 이미지 없음 %s" % (cert, r["id"], q["n"], im))
        total += q_total
        total_empty += q_empty
        flag = ""
        if cert in MUST_BE_FULL:
            flag = "  <-- 해설 공백 %s" % ("0 OK" if q_empty == 0 else "%d건 실패" % q_empty)
            if q_empty:
                problems.append("%s: 해설 공백 %d건" % (cert, q_empty))
        print("%-3s 회차 %2d · 문항 %4d · 해설 공백 %4d%s" % (cert, len(rounds), q_total, q_empty, flag))

    print("-" * 52)
    print("필기 전체 %d문항 · 해설 공백 %d건" % (total, total_empty))
    print("환경·위생 4종목(wi·da·su·pw) 3,200문항 해설 공백: %s" % (
        "0건 확인" if all(not problems or "해설 공백" not in p for p in problems) else "미달"))

    if problems:
        print("\n문제 %d건" % len(problems))
        for p in problems[:50]:
            print(" -", p)
        return 1
    print("이상 없음")
    return 0


if __name__ == "__main__":
    sys.exit(main())
