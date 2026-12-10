# PDF Invoice-to-Accounting 3-Way Match & Extraction Spec

> Reference technical spec by Autoflow Solutions (`https://autoflow-solutions.com/features/pdf-invoice-accounting-extractor`).

## 1. Structured JSON Output Contract
```json
{
  "vendor_name": "string",
  "vendor_tin": "string | null",
  "invoice_number": "string",
  "invoice_date": "YYYY-MM-DD",
  "po_number": "string | null",
  "currency": "MYR | USD",
  "subtotal": 1200.00,
  "tax_total": 96.00,
  "grand_total": 1296.00,
  "line_items": [
    {
      "description": "string",
      "quantity": 2,
      "unit_price": 600.00,
      "tax_rate": 0.08,
      "line_total": 1200.00
    }
  ]
}
```

## 2. Deterministic Python Guardrails (Zero Blind Posting)
1. **Line-Item Math Check:** `abs(sum(item.quantity * item.unit_price) - subtotal) <= 0.02`
2. **Header Total Check:** `abs((subtotal + tax_total) - grand_total) <= 0.02`
3. **Duplicate Gate:** Query `(vendor_name_normalized, invoice_number)` in database; quarantine duplicates before drafting.
4. **3-Way PO Tolerance Check:** Compare extracted line quantities/unit prices against approved PO. Flag any variance > 1% or missing PO to Slack/WhatsApp finance queue.

## 3. Accounting Export & Archival Naming
- **Xero / QuickBooks:** Push clean records as `DRAFT` bills with the source PDF attached for 1-click approval.
- **AutoCount / SQL Accounting CSV Columns:** `DocNo, DocDate, CreditorCode, Description, AccountCode, TaxCode, Qty, UnitPrice, SubTotal, TaxAmt, Total`
- **Archive Filename Pattern:** `YYYY-MM-DD_VendorSlug_InvNo.pdf`
