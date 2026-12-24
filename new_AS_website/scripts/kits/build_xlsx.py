"""Build the Excel copies of the /features kit calculators into public/kits/*.xlsx.

The formulas mirror src/lib/kitCalculators.ts. If you change one, change the other.
Usage: python scripts/kits/build_xlsx.py
"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "kits"

NEON = "C4EF17"
BLACK = "050505"
SOFT = "F5F5F3"
INPUT = "FFF8D6"

F_TITLE = Font(name="Arial", size=18, bold=True, color="FFFFFF")
F_BRAND = Font(name="Arial", size=11, bold=True, italic=True, color=NEON)
F_H = Font(name="Arial", size=12, bold=True, color=BLACK)
F_LABEL = Font(name="Arial", size=10, color=BLACK)
F_BOLD = Font(name="Arial", size=10, bold=True, color=BLACK)
F_BIG = Font(name="Arial", size=14, bold=True, color=BLACK)
F_NOTE = Font(name="Arial", size=9, italic=True, color="5A5A5A")
F_CTA = Font(name="Arial", size=11, bold=True, color="FFFFFF")
F_LINK = Font(name="Arial", size=10, bold=True, color=NEON, underline="single")

FILL_BLACK = PatternFill("solid", fgColor=BLACK)
FILL_NEON = PatternFill("solid", fgColor=NEON)
FILL_INPUT = PatternFill("solid", fgColor=INPUT)
FILL_SOFT = PatternFill("solid", fgColor=SOFT)
THIN = Side(style="thin", color="BFBFBF")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)

CALL = "https://cal.com/autoflow-solutions/book-a-discovery-call"
AUDIT = "https://autoflow-solutions.com/ai-self-audit"

MONEY = '#,##0'
PCT = '0%'
NUM1 = '#,##0.0'


def header(ws, title: str, subtitle: str, width_cols: int = 4) -> None:
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 58
    ws.column_dimensions["B"].width = 18
    ws.column_dimensions["C"].width = 10
    ws.column_dimensions["D"].width = 40
    for row in (1, 2, 3):
        for col in range(1, width_cols + 1):
            ws.cell(row=row, column=col).fill = FILL_BLACK
    ws["A1"] = "Autoflow Solutions"
    ws["A1"].font = F_BRAND
    ws["A2"] = title
    ws["A2"].font = F_TITLE
    ws["A3"] = subtitle
    ws["A3"].font = Font(name="Arial", size=10, color="DDDDDD")
    ws.row_dimensions[2].height = 28
    for col in range(1, width_cols + 1):
        ws.cell(row=4, column=col).fill = FILL_NEON
    ws.row_dimensions[4].height = 5


def section(ws, row: int, text: str) -> None:
    ws.cell(row=row, column=1, value=text).font = F_H


def input_row(ws, row: int, label: str, value, fmt: str, unit_ref: str | None = None, note: str | None = None) -> str:
    ws.cell(row=row, column=1, value=label).font = F_LABEL
    c = ws.cell(row=row, column=2, value=value)
    c.fill = FILL_INPUT
    c.border = BOX
    c.number_format = fmt
    c.font = F_BOLD
    c.alignment = Alignment(horizontal="right")
    if unit_ref:
        ws.cell(row=row, column=3, value=f"={unit_ref}").font = F_NOTE
    if note:
        ws.cell(row=row, column=4, value=note).font = F_NOTE
    return f"B{row}"


def result_row(ws, row: int, label: str, formula: str, fmt: str, unit_ref: str | None = None, headline: bool = False) -> str:
    a = ws.cell(row=row, column=1, value=label)
    b = ws.cell(row=row, column=2, value=formula)
    b.number_format = fmt
    b.alignment = Alignment(horizontal="right")
    if unit_ref:
        ws.cell(row=row, column=3, value=f"={unit_ref}").font = F_BOLD
    if headline:
        for col in (1, 2, 3):
            ws.cell(row=row, column=col).fill = FILL_NEON
        a.font = F_BOLD
        b.font = F_BIG
        ws.row_dimensions[row].height = 22
    else:
        a.font = F_LABEL
        b.font = F_BOLD
    return f"B{row}"


def cta(ws, row: int, extra: str | None = None) -> None:
    for r in range(row, row + 4):
        for col in range(1, 5):
            ws.cell(row=r, column=col).fill = FILL_BLACK
    ws.cell(row=row, column=1, value="Want us to review your numbers?").font = F_CTA
    ws.cell(row=row + 1, column=1, value="Reply to the kit email with your filled calculator, or book a 15-min scope call.").font = Font(name="Arial", size=10, color="DDDDDD")
    link = ws.cell(row=row + 2, column=1, value="Book a 15-min scope call")
    link.hyperlink = CALL
    link.font = F_LINK
    link2 = ws.cell(row=row + 3, column=1, value="Take the free AI self-audit")
    link2.hyperlink = AUDIT
    link2.font = F_LINK
    if extra:
        ws.cell(row=row - 2, column=1, value=extra).font = F_BOLD
        ws.cell(row=row - 2, column=1).alignment = Alignment(wrap_text=True, vertical="center")
        for col in range(1, 5):
            ws.cell(row=row - 2, column=col).fill = FILL_NEON
        ws.merge_cells(start_row=row - 2, start_column=1, end_row=row - 2, end_column=4)
        ws.row_dimensions[row - 2].height = 36


def currency_picker(ws, row: int, myr_price: int, usd_price: int) -> tuple[str, str]:
    ws.cell(row=row, column=1, value="Currency").font = F_LABEL
    cur = ws.cell(row=row, column=2, value="RM")
    cur.fill = FILL_INPUT
    cur.border = BOX
    cur.font = F_BOLD
    cur.alignment = Alignment(horizontal="right")
    dv = DataValidation(type="list", formula1='"RM,USD"', allow_blank=False)
    ws.add_data_validation(dv)
    dv.add(cur)
    ws.cell(row=row, column=4, value="Type your money amounts in the currency you pick.").font = F_NOTE
    price_row = row + 1
    ws.cell(row=price_row, column=1, value="Add-on price").font = F_LABEL
    p = ws.cell(row=price_row, column=2, value=f'=IF(B{row}="USD",{usd_price},{myr_price})')
    p.number_format = MONEY
    p.font = F_BOLD
    p.alignment = Alignment(horizontal="right")
    ws.cell(row=price_row, column=3, value=f"=B{row}").font = F_NOTE
    return f"B{row}", f"B{price_row}"


def how_it_works(wb: Workbook, lines: list[str]) -> None:
    ws = wb.create_sheet("How it works")
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 110
    ws["A1"] = "How we calculate this"
    ws["A1"].font = F_H
    for i, line in enumerate(lines, start=3):
        c = ws.cell(row=i, column=1, value=line)
        c.font = F_LABEL
        c.alignment = Alignment(wrap_text=True, vertical="top")
        ws.row_dimensions[i].height = 30
    ws.cell(row=len(lines) + 4, column=1, value="Yellow cells on the Calculator tab are yours to change. Everything else is worked out for you.").font = F_NOTE


def whatsapp() -> Workbook:
    wb = Workbook()
    ws = wb.active
    ws.title = "Calculator"
    header(ws, "WhatsApp Lead Leakage Calculator", "How much revenue slow and after-hours WhatsApp replies cost you.")
    cur, price = currency_picker(ws, 6, 2500, 600)
    section(ws, 9, "Your numbers")
    a = input_row(ws, 10, "WhatsApp enquiries per month", 300, '#,##0')
    b = input_row(ws, 11, "Share that wait more than 5 minutes or arrive after hours", 0.4, PCT, note="Message your own number after 6pm to check.")
    c = input_row(ws, 12, "Close rate when you reply fast", 0.1, PCT)
    d = input_row(ws, 13, "Share of slow-reply buyers who go elsewhere", 0.5, PCT, note="Our working assumption. Change it to match what you see.")
    e = input_row(ws, 14, "Average deal value", 1500, MONEY, unit_ref=cur)
    section(ws, 16, "Your result")
    lost = result_row(ws, 17, "Deals lost per month", f"={a}*{b}*{c}*{d}", NUM1)
    monthly = result_row(ws, 18, "Revenue at risk per month", f"={lost}*{e}", MONEY, unit_ref=cur, headline=True)
    result_row(ws, 19, "Revenue at risk per year", f"={monthly}*12", MONEY, unit_ref=cur)
    result_row(ws, 20, "24/7 WhatsApp qualifier covers its cost in (months)", f'=IF({monthly}>0,{price}/{monthly},"n/a")', NUM1)
    cta(ws, 25, "Handling 30+ enquiries/day or losing after-hours leads? We deploy a 24/7 WhatsApp AI qualifier on your number in 7–14 days for RM 2,500.")
    how_it_works(wb, [
        "Deals lost per month = enquiries × share answered slowly × close rate × share of slow-reply buyers who go elsewhere.",
        "Revenue at risk = deals lost × average deal value. Yearly figure = monthly × 12.",
        "Context: research in Harvard Business Review (\"The Short Life of Online Sales Leads\", 2011) found firms that replied within an hour were nearly 7 times as likely to qualify a lead as firms that waited longer. The 50% loss rate is our working assumption, so change it to match your own experience.",
    ])
    return wb


def myinvois() -> Workbook:
    wb = Workbook()
    ws = wb.active
    ws.title = "Readiness scorecard"
    header(ws, "LHDN MyInvois Readiness Scorecard", "Step 1: are you in scope? Step 2: score your readiness Red, Amber or Green.")
    section(ws, 6, "Step 1. Are you in scope?")
    options = [
        "Below RM 3 million",
        "Below RM 3 million, but part of a group at RM 3 million or more",
        "RM 3 million or more",
    ]
    ws.cell(row=7, column=1, value="Annual turnover").font = F_LABEL
    t = ws.cell(row=7, column=2, value=options[2])
    t.fill = FILL_INPUT
    t.border = BOX
    t.font = F_BOLD
    ws.merge_cells("B7:D7")
    dv = DataValidation(type="list", formula1='"' + ",".join(o.replace(",", "") for o in options) + '"')
    # Excel lists can't contain commas, so the stored option text has them removed.
    t.value = options[2]
    ws.add_data_validation(dv)
    dv.add("B7")
    ws.cell(row=8, column=1, value="Exempt from 1 September 2026 if turnover is below RM 3 million (LHDN e-Invoice Guideline v4.8), unless a shareholder, holding company or related company is at RM 3 million or more. Confirm with your tax agent.").font = F_NOTE
    ws.cell(row=8, column=1).alignment = Alignment(wrap_text=True)
    ws.merge_cells("A8:D8")
    ws.row_dimensions[8].height = 28

    section(ws, 10, "Step 2. Readiness check (choose Yes or No)")
    questions = [
        "We have our own TIN, BRN and MSIC code on record.",
        "We hold TIN and BRN details for our regular business customers.",
        "We hold TIN and BRN details for our regular suppliers.",
        "Every single sale above RM 10,000 can get its own e-invoice.",
        "We can group everyday consumer sales into one consolidated e-invoice each month.",
        "Our billing or POS system can export invoice data, or already connects to MyInvois.",
        "Someone owns rejected and cancelled e-invoices (72-hour window).",
        "We know which classification codes apply to what we sell.",
    ]
    yn = DataValidation(type="list", formula1='"Yes,No"')
    ws.add_data_validation(yn)
    first = 11
    for i, q in enumerate(questions):
        r = first + i
        ws.cell(row=r, column=1, value=q).font = F_LABEL
        ws.cell(row=r, column=1).alignment = Alignment(wrap_text=True)
        cell = ws.cell(row=r, column=2, value="No")
        cell.fill = FILL_INPUT
        cell.border = BOX
        cell.font = F_BOLD
        cell.alignment = Alignment(horizontal="center")
        yn.add(cell)
    last = first + len(questions) - 1
    rng = f"B{first}:B{last}"

    section(ws, 20, "Step 3. Month-end cost (optional)")
    hrs = input_row(ws, 21, "Staff hours a month on manual MyInvois Portal work", 16, '#,##0')
    cost = input_row(ws, 22, "Staff cost per hour (RM)", 25, MONEY)

    section(ws, 24, "Your result")
    score = result_row(ws, 25, "Readiness score (out of 8)", f'=COUNTIF({rng},"Yes")', '0')
    rating = result_row(
        ws, 26, "Your rating",
        f'=IF(B7="{options[0]}","Exempt for now",IF({score}>=7,"Green",IF({score}>=4,"Amber","Red")))',
        "@", headline=True,
    )
    result_row(ws, 27, "Manual portal work per year (RM)", f"={hrs}*{cost}*12", MONEY)
    for word, color in (("Green", "C6EFCE"), ("Amber", "FFE699"), ("Red", "FFC7CE")):
        ws.conditional_formatting.add(rating, CellIsRule(operator="equal", formula=[f'"{word}"'], fill=PatternFill("solid", fgColor=color)))
    cta(ws, 32, "Our LHDN MyInvois Connector links your POS, online store or billing system to MyInvois from RM 4,500, without replacing the system your team already knows.")

    tr = wb.create_sheet("TIN tracker")
    tr.sheet_view.showGridLines = False
    cols = ["Business name", "Customer or supplier", "Contact (email / WhatsApp)", "Date asked", "Date replied",
            "TIN", "BRN (SSM no.)", "SST no. (if any)", "Registered address", "e-Invoice email", "Missing items"]
    widths = [30, 20, 28, 13, 13, 18, 18, 16, 36, 26, 14]
    for i, (name, w) in enumerate(zip(cols, widths), start=1):
        c = tr.cell(row=1, column=i, value=name)
        c.font = Font(name="Arial", size=10, bold=True, color="FFFFFF")
        c.fill = FILL_BLACK
        c.alignment = Alignment(wrap_text=True, vertical="center")
        tr.column_dimensions[c.column_letter].width = w
    tr.row_dimensions[1].height = 30
    kind = DataValidation(type="list", formula1='"Customer,Supplier"')
    tr.add_data_validation(kind)
    kind.add("B2:B500")
    for r in range(2, 501):
        tr.cell(row=r, column=11, value=f'=IF(A{r}="","",COUNTBLANK(F{r}:G{r})+COUNTBLANK(I{r}:J{r}))')
        tr.cell(row=r, column=4).number_format = "dd/mm/yyyy"
        tr.cell(row=r, column=5).number_format = "dd/mm/yyyy"
    tr.conditional_formatting.add("K2:K500", FormulaRule(formula=["AND(K2<>\"\",K2>0)"], fill=PatternFill("solid", fgColor="FFC7CE")))
    tr.freeze_panes = "B2"

    how_it_works(wb, [
        "Scope: the LHDN e-Invoice Guideline (v4.8, 30 August 2026) exempts businesses with annual turnover below RM 3 million from 1 September 2026. The exemption does not apply if a shareholder, holding company or related company has turnover of RM 3 million or more. Confirm your own position with your tax agent.",
        "In scope: any single transaction above RM 10,000 needs its own e-invoice, even during the relaxation period that runs to 31 December 2027. Everyday consumer sales can go into a monthly consolidated e-invoice.",
        "Score: 7 or 8 Yes answers = Green, 4 to 6 = Amber, 0 to 3 = Red.",
        "Month-end cost = portal hours × staff cost per hour × 12.",
        "TIN tracker: one row per customer or supplier. 'Missing items' counts empty TIN, BRN, address and e-invoice email cells.",
    ])
    return wb


def manual_ap() -> Workbook:
    wb = Workbook()
    ws = wb.active
    ws.title = "Calculator"
    header(ws, "Hidden Cost of Manual AP Calculator", "Hours, rework and money spent keying supplier invoices, DOs and bank statements.")
    cur, price = currency_picker(ws, 6, 2800, 700)
    section(ws, 9, "What your team keys in each month")
    inv = input_row(ws, 10, "Supplier invoices", 400, '#,##0')
    inv_m = input_row(ws, 11, "Minutes to key one invoice", 6, '#,##0')
    dos = input_row(ws, 12, "Delivery orders (DOs)", 200, '#,##0')
    do_m = input_row(ws, 13, "Minutes to check one DO", 3, '#,##0')
    bank = input_row(ws, 14, "Bank statement pages", 40, '#,##0')
    bank_m = input_row(ws, 15, "Minutes to reconcile one page", 5, '#,##0')
    section(ws, 17, "Cost and errors")
    rate = input_row(ws, 18, "Accounts clerk cost per hour", 25, MONEY, unit_ref=cur)
    err = input_row(ws, 19, "Share of invoices with a keying error", 0.03, '0.0%')
    fix = input_row(ws, 20, "Minutes to find and fix one error", 30, '#,##0')
    section(ws, 22, "Your result")
    keying = result_row(ws, 23, "Keying hours per month", f"=({inv}*{inv_m}+{dos}*{do_m}+{bank}*{bank_m})/60", NUM1)
    rework = result_row(ws, 24, "Rework hours per month", f"={inv}*{err}*{fix}/60", NUM1)
    yearly_h = result_row(ws, 25, "Hours burned per year", f"=({keying}+{rework})*12", '#,##0')
    result_row(ws, 26, "Hours burned per week", f"={yearly_h}/52", NUM1)
    result_row(ws, 27, "Keying-error rework per year", f"={rework}*12*{rate}", MONEY, unit_ref=cur)
    yearly = result_row(ws, 28, "Total cost of manual AP per year", f"={yearly_h}*{rate}", MONEY, unit_ref=cur, headline=True)
    result_row(ws, 29, "PDF Invoice Extractor pays for itself in (weeks)", f'=IF({yearly}>0,{price}/({yearly}/52),"n/a")', NUM1)
    cta(ws, 34, "If your team spends >10 hours/week keying PDFs, the RM 2,800 extractor pays for itself in under 6 weeks.")
    how_it_works(wb, [
        "Keying hours per month = (invoices × minutes + DOs × minutes + bank pages × minutes) ÷ 60.",
        "Rework hours per month = invoices × error rate × minutes to fix ÷ 60.",
        "Yearly cost = (keying hours + rework hours) × 12 × clerk cost per hour.",
        "Payback = extractor price ÷ weekly cost of the manual work.",
    ])
    return wb


def clinic() -> Workbook:
    wb = Workbook()
    ws = wb.active
    ws.title = "Calculator"
    header(ws, "Clinic No-Show Revenue Leak Calculator", "What no-shows cost your clinic each year, and what a 40% drop brings back.")
    cur, price = currency_picker(ws, 6, 3000, 899)
    section(ws, 9, "Your numbers")
    appts = input_row(ws, 10, "Appointments per week", 200, '#,##0')
    rate = input_row(ws, 11, "No-show rate", 0.15, PCT)
    bill = input_row(ws, 12, "Average bill or procedure value", 150, MONEY, unit_ref=cur)
    ws.cell(row=13, column=1, value="No-show drop").font = F_LABEL
    drop = ws.cell(row=13, column=2, value=0.4)
    drop.number_format = PCT
    drop.font = F_BOLD
    drop.alignment = Alignment(horizontal="right")
    section(ws, 15, "Your result")
    missed = result_row(ws, 16, "Missed appointments per week", f"={appts}*{rate}", NUM1)
    lost = result_row(ws, 17, "Revenue lost to no-shows per year", f"={missed}*{bill}*52", MONEY, unit_ref=cur, headline=True)
    recovered = result_row(ws, 18, "Recovered at a 40% no-show drop", f"={lost}*B13", MONEY, unit_ref=cur)
    result_row(ws, 19, "Clinic Patient Intake AI covers its cost in (months)", f'=IF({recovered}>0,{price}/({recovered}/12),"n/a")', NUM1)
    cta(ws, 24, "Our Clinic Patient Intake AI sends reminders, fills cancelled slots from your waitlist and books patients 24/7 on WhatsApp, from RM 3,000, live in 7–14 days.")
    how_it_works(wb, [
        "Yearly revenue lost = appointments per week × no-show rate × average bill × 52.",
        "Revenue recovered = yearly revenue lost × 40%, the drop in no-shows from automated confirmations, reminders and waitlist backfill.",
    ])
    return wb


BUILDERS = {
    "whatsapp-lead-leakage-calculator": whatsapp,
    "myinvois-readiness-scorecard": myinvois,
    "manual-ap-cost-calculator": manual_ap,
    "clinic-no-show-calculator": clinic,
}

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, build in BUILDERS.items():
        wb = build()
        wb.properties.creator = "Autoflow Solutions"
        wb.properties.title = name.replace("-", " ").title()
        path = OUT / f"{name}.xlsx"
        wb.save(path)
        print(f"built {path.relative_to(ROOT)}")
