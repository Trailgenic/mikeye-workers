"""Print one worksheet of a checklist workbook as JSON rows.

Usage: python3 -I scripts/read-xlsx.py WORKBOOK.xlsx SHEET
The header row is the first row whose first cell is "ID".
"""
import json
import sys
import warnings

import openpyxl

warnings.filterwarnings("ignore")
path, sheet = sys.argv[1], sys.argv[2]
rows = list(openpyxl.load_workbook(path, data_only=True)[sheet].iter_rows(values_only=True))
start = next(i for i, r in enumerate(rows) if r and r[0] == "ID")
header = rows[start]
out = []
for r in rows[start + 1:]:
    if not r or not r[0]:
        continue
    out.append({str(h): (v.strip() if isinstance(v, str) else v) for h, v in zip(header, r) if h})
print(json.dumps(out))
