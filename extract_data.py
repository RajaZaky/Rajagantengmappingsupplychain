import openpyxl
import json

wb = openpyxl.load_workbook(r'D:\Business Case\VY Case\3PL Supply Chain\Global_BookSupplyChain_Mapping.xlsx')

output = {}

for name in wb.sheetnames:
    ws = wb[name]
    rows = []
    for row in ws.iter_rows(min_row=1, max_row=ws.max_row, max_col=ws.max_column, values_only=True):
        rows.append([str(v) if v is not None else "" for v in row])
    output[name] = rows

with open(r'D:\Business Case\VY Case\3PL Supply Chain\extracted_data.json', 'w', encoding='utf-8') as f:
    json.dump(output, f, ensure_ascii=False, indent=2)

print("Done! Extracted data to extracted_data.json")
for name in wb.sheetnames:
    print(f"  {name}: {len(output[name])} rows")
