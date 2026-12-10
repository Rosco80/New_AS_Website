# LHDN MyInvois 2026 Pre-Validation Checklist & Routing SOP

> Reference guide by Autoflow Solutions (`https://autoflow-solutions.com/features/lhdn-myinvois-connector`). Confirm entity-specific tax thresholds with your licensed tax agent or the official LHDN MyInvois Portal.

## 1. Threshold & Group Exception Check (Dec 2026)
- [ ] Confirm annual turnover vs. RM3M exemption threshold (effective 1 Sep 2026).
- [ ] Verify whether any corporate shareholder, holding company, related entity, or JV has annual turnover >= RM3M (disqualifies exemption).
- [ ] Confirm mandatory go-live status if RM3M–RM5M (live 1 Jul 2026; interim relaxation until 31 Dec 2027).

## 2. Deterministic Routing Rules (Before Submission)
- [ ] **Single Transaction > RM10,000:** Route strictly to individual e-Invoice submission (cannot be consolidated).
- [ ] **B2B Buyer Request:** Require validated individual e-Invoice using buyer TIN + BRN/NRIC.
- [ ] **Standard B2C Receipts:** Queue for consolidated monthly submission within **7 calendar days** after month-end.

## 3. Mandatory Payload Validation Matrix
| Field | Validation Rule | Failure Action |
| :--- | :--- | :--- |
| Supplier TIN / BRN | Matches LHDN registered entity profile | Halt & alert finance owner |
| Buyer TIN / Reg No | Valid format (individual or company) or `EI00000000010` general public (B2C consolidated only) | Route to WhatsApp/email TIN request queue |
| MSIC Code | Valid 5-digit Malaysia Standard Industrial Classification code | Reject missing/invalid code |
| Classification Code | 3-digit LHDN item classification code (001–045; `004` allowed for consolidated) | Map SKU/category deterministically |
| Tax / SST Totals | `sum(line_subtotals) + tax_total == payable_total` (tolerance <= 0.01) | Quarantine in human exception queue |

## 4. Write-Back & Audit Trail
- [ ] Persist raw MyInvois request + OAuth2 response JSON in PostgreSQL / Supabase.
- [ ] Store returned Unique Identifier Number (`uuid` / `longId`) and validation timestamp on the order/invoice row.
- [ ] Dispatch validated PDF with QR code to buyer via email or Official WhatsApp template.
