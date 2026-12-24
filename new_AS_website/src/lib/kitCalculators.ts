// Free-kit calculators for /features/<slug>#calculator.
// One source of truth: the page runs these functions, and scripts/kits/build_xlsx.py
// writes the same formulas into the Excel copies. Keep the two in step.

export type KitId = 'whatsapp-lead-leakage' | 'myinvois-readiness' | 'manual-ap-cost' | 'clinic-no-show';
export type Currency = 'MYR' | 'USD';

export interface NumberInput {
  kind: 'number';
  id: string;
  label: string;
  help?: string;
  unit: 'money' | 'percent' | 'count' | 'minutes' | 'hours';
  defaultMyr: number;
  defaultUsd?: number;
  min: number;
  max: number;
  step: number;
}

export interface ChoiceInput {
  kind: 'choice';
  id: string;
  label: string;
  help?: string;
  options: { value: string; label: string }[];
  default: string;
}

export interface YesNoInput {
  kind: 'yesno';
  id: string;
  label: string;
}

export type KitInput = NumberInput | ChoiceInput | YesNoInput;

export interface KitInputGroup {
  title?: string;
  inputs: KitInput[];
}

export type KitValues = Record<string, number | string | boolean>;

export interface KitResultRow {
  label: string;
  value: string;
  tone?: 'headline' | 'good' | 'warn' | 'bad';
}

export interface KitResult {
  rows: KitResultRow[];
  /** Short plain-English summary, stored on the lead as KIT_RESULT. */
  headline: string;
  note?: string;
}

export interface KitContext {
  currency: Currency;
  priceMyr: number;
  priceUsd: number;
}

export interface KitCalculatorDef {
  id: KitId;
  currencies: Currency[];
  groups: KitInputGroup[];
  methodology: string[];
  compute: (v: KitValues, ctx: KitContext) => KitResult;
}

const num = (v: KitValues, id: string): number => {
  const n = Number(v[id]);
  return Number.isFinite(n) ? n : 0;
};

const yes = (v: KitValues, id: string): boolean => v[id] === true || v[id] === 'yes';

export function formatMoney(amount: number, currency: Currency): string {
  const rounded = Math.round(amount);
  return currency === 'MYR'
    ? `RM ${rounded.toLocaleString('en-MY')}`
    : `$${rounded.toLocaleString('en-US')}`;
}

const formatNumber = (n: number, digits = 0): string =>
  n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: 0 });

const price = (ctx: KitContext): number => (ctx.currency === 'MYR' ? ctx.priceMyr : ctx.priceUsd);

// 1. WhatsApp Lead Leakage ---------------------------------------------------

const whatsapp: KitCalculatorDef = {
  id: 'whatsapp-lead-leakage',
  currencies: ['MYR', 'USD'],
  groups: [
    {
      inputs: [
        { kind: 'number', id: 'enquiries', label: 'WhatsApp enquiries per month', unit: 'count', defaultMyr: 300, min: 0, max: 100000, step: 10 },
        { kind: 'number', id: 'slowShare', label: 'Share that wait more than 5 minutes or arrive after hours', help: 'Not sure? Message your own number after 6pm and see how long the reply takes.', unit: 'percent', defaultMyr: 40, min: 0, max: 100, step: 5 },
        { kind: 'number', id: 'closeRate', label: 'Close rate when you reply fast', unit: 'percent', defaultMyr: 10, min: 0, max: 100, step: 1 },
        { kind: 'number', id: 'slowLoss', label: 'Share of slow-reply buyers who go elsewhere', help: 'Our working assumption is 50%. Change it to match what you see.', unit: 'percent', defaultMyr: 50, min: 0, max: 100, step: 5 },
        { kind: 'number', id: 'dealValue', label: 'Average deal value', unit: 'money', defaultMyr: 1500, defaultUsd: 400, min: 0, max: 10000000, step: 50 }
      ]
    }
  ],
  methodology: [
    'Lost deals per month = enquiries × share answered slowly × close rate × share of slow-reply buyers who go elsewhere.',
    'Revenue at risk = lost deals × average deal value. Yearly figure = monthly × 12.',
    'Context: research in Harvard Business Review ("The Short Life of Online Sales Leads", 2011) found firms that replied within an hour were nearly 7 times as likely to qualify a lead as firms that waited longer. The 50% loss rate is our working assumption, so change it to match your own experience.'
  ],
  compute(v, ctx) {
    const lostDeals = num(v, 'enquiries') * (num(v, 'slowShare') / 100) * (num(v, 'closeRate') / 100) * (num(v, 'slowLoss') / 100);
    const monthly = lostDeals * num(v, 'dealValue');
    const yearly = monthly * 12;
    const p = price(ctx);
    const months = monthly > 0 ? p / monthly : Infinity;
    return {
      rows: [
        { label: 'Deals lost per month', value: formatNumber(lostDeals, 1) },
        { label: 'Revenue at risk per month', value: formatMoney(monthly, ctx.currency), tone: 'headline' },
        { label: 'Revenue at risk per year', value: formatMoney(yearly, ctx.currency), tone: 'bad' },
        {
          label: `24/7 WhatsApp qualifier (${formatMoney(p, ctx.currency)}) covers its cost in`,
          value: Number.isFinite(months) ? `${formatNumber(Math.max(months, 0.1), 1)} months` : 'n/a',
          tone: 'good'
        }
      ],
      headline: `about ${formatMoney(monthly, ctx.currency)} a month in lost WhatsApp deals`
    };
  }
};

// 2. LHDN MyInvois Readiness --------------------------------------------------

const READINESS_QUESTIONS: YesNoInput[] = [
  { kind: 'yesno', id: 'q1', label: 'We have our own TIN, BRN and MSIC code on record.' },
  { kind: 'yesno', id: 'q2', label: 'We hold TIN and BRN details for our regular business customers.' },
  { kind: 'yesno', id: 'q3', label: 'We hold TIN and BRN details for our regular suppliers.' },
  { kind: 'yesno', id: 'q4', label: 'Every single sale above RM 10,000 can get its own e-invoice.' },
  { kind: 'yesno', id: 'q5', label: 'We can group everyday consumer sales into one consolidated e-invoice each month.' },
  { kind: 'yesno', id: 'q6', label: 'Our billing or POS system can export invoice data, or already connects to MyInvois.' },
  { kind: 'yesno', id: 'q7', label: 'Someone owns rejected and cancelled e-invoices (72-hour window).' },
  { kind: 'yesno', id: 'q8', label: 'We know which classification codes apply to what we sell.' }
];

const myinvois: KitCalculatorDef = {
  id: 'myinvois-readiness',
  currencies: ['MYR'],
  groups: [
    {
      title: 'Step 1. Are you in scope?',
      inputs: [
        {
          kind: 'choice',
          id: 'turnover',
          label: 'Annual turnover',
          options: [
            { value: 'under3m', label: 'Below RM 3 million' },
            { value: 'group', label: 'Below RM 3 million, but part of a group at RM 3 million or more' },
            { value: 'over3m', label: 'RM 3 million or more' }
          ],
          default: 'over3m'
        },
        {
          kind: 'choice',
          id: 'system',
          label: 'What do you invoice from today?',
          options: [
            { value: 'autocount', label: 'AutoCount' },
            { value: 'sql', label: 'SQL Accounting' },
            { value: 'xero', label: 'Xero' },
            { value: 'pos', label: 'POS system or manual / Excel' },
            { value: 'ecom', label: 'Shopify or another online store' },
            { value: 'other', label: 'Something else' }
          ],
          default: 'pos'
        }
      ]
    },
    { title: 'Step 2. Readiness check (tick what is true today)', inputs: READINESS_QUESTIONS },
    {
      title: 'Step 3. Month-end cost (optional)',
      inputs: [
        { kind: 'number', id: 'portalHours', label: 'Staff hours a month spent on manual MyInvois Portal work', unit: 'hours', defaultMyr: 16, min: 0, max: 1000, step: 1 },
        { kind: 'number', id: 'hourlyCost', label: 'Staff cost per hour', unit: 'money', defaultMyr: 25, min: 0, max: 1000, step: 1 }
      ]
    }
  ],
  methodology: [
    'Scope: the LHDN e-Invoice Guideline (v4.8, 30 August 2026) exempts businesses with annual turnover below RM 3 million from 1 September 2026. The exemption does not apply if a shareholder, holding company or related company has turnover of RM 3 million or more. Confirm your own position with your tax agent.',
    'In scope: any single transaction above RM 10,000 needs its own e-invoice, even during the relaxation period that runs to 31 December 2027. Everyday consumer sales can go into a monthly consolidated e-invoice.',
    'Score: 7 or 8 ticks = Green, 4 to 6 = Amber, 0 to 3 = Red.',
    'Month-end cost = portal hours × staff cost per hour, × 12 for the year.'
  ],
  compute(v) {
    if (v.turnover === 'under3m') {
      return {
        rows: [
          { label: 'Your position', value: 'Exempt for now', tone: 'good' },
          { label: 'What to watch', value: 'The exemption ends if turnover reaches RM 3 million' }
        ],
        headline: 'exempt from MyInvois for now (turnover below RM 3 million)',
        note: 'The exemption does not apply if a shareholder, holding company or related company has turnover of RM 3 million or more. Business customers may still ask for your TIN and BRN, so keep them handy. Your tax agent can confirm your position.'
      };
    }
    const score = READINESS_QUESTIONS.filter((q) => yes(v, q.id)).length;
    const rating = score >= 7 ? 'Green' : score >= 4 ? 'Amber' : 'Red';
    const tone = rating === 'Green' ? 'good' : rating === 'Amber' ? 'warn' : 'bad';
    const monthly = num(v, 'portalHours') * num(v, 'hourlyCost');
    const system = String(v.system || '');
    const note =
      system === 'autocount' || system === 'sql' || system === 'xero'
        ? 'Check whether your accounting software already offers a MyInvois module. The connector fits best when sales come from a POS, an online store or a custom billing system.'
        : 'Sales from a POS, online store or custom billing system usually need a connector to reach MyInvois without manual uploads.';
    const rows: KitResultRow[] = [
      { label: 'Readiness score', value: `${rating}: ${score} of 8 ready`, tone },
      { label: 'Gaps to close', value: String(8 - score) }
    ];
    if (monthly > 0) {
      rows.push({ label: 'Manual portal work per year', value: formatMoney(monthly * 12, 'MYR'), tone: 'headline' });
    }
    return {
      rows,
      headline: `${rating} on MyInvois readiness (${score} of 8 ready)${monthly > 0 ? `, about ${formatMoney(monthly * 12, 'MYR')} a year in manual portal work` : ''}`,
      note
    };
  }
};

// 3. Hidden Cost of Manual AP ------------------------------------------------

const manualAp: KitCalculatorDef = {
  id: 'manual-ap-cost',
  currencies: ['MYR', 'USD'],
  groups: [
    {
      title: 'What your team keys in each month',
      inputs: [
        { kind: 'number', id: 'invoices', label: 'Supplier invoices', unit: 'count', defaultMyr: 400, min: 0, max: 100000, step: 10 },
        { kind: 'number', id: 'invoiceMins', label: 'Minutes to key one invoice', unit: 'minutes', defaultMyr: 6, min: 0, max: 120, step: 1 },
        { kind: 'number', id: 'dos', label: 'Delivery orders (DOs)', unit: 'count', defaultMyr: 200, min: 0, max: 100000, step: 10 },
        { kind: 'number', id: 'doMins', label: 'Minutes to check one DO', unit: 'minutes', defaultMyr: 3, min: 0, max: 120, step: 1 },
        { kind: 'number', id: 'bankPages', label: 'Bank statement pages', unit: 'count', defaultMyr: 40, min: 0, max: 10000, step: 5 },
        { kind: 'number', id: 'bankMins', label: 'Minutes to reconcile one page', unit: 'minutes', defaultMyr: 5, min: 0, max: 120, step: 1 }
      ]
    },
    {
      title: 'Cost and errors',
      inputs: [
        { kind: 'number', id: 'hourlyCost', label: 'Accounts clerk cost per hour', unit: 'money', defaultMyr: 25, defaultUsd: 25, min: 0, max: 1000, step: 1 },
        { kind: 'number', id: 'errorRate', label: 'Share of invoices with a keying error', unit: 'percent', defaultMyr: 3, min: 0, max: 100, step: 0.5 },
        { kind: 'number', id: 'reworkMins', label: 'Minutes to find and fix one error', unit: 'minutes', defaultMyr: 30, min: 0, max: 600, step: 5 }
      ]
    }
  ],
  methodology: [
    'Keying hours per month = (invoices × minutes + DOs × minutes + bank pages × minutes) ÷ 60.',
    'Rework hours per month = invoices × error rate × minutes to fix ÷ 60.',
    'Yearly cost = (keying hours + rework hours) × 12 × clerk cost per hour.',
    'Payback = extractor price ÷ weekly cost of the manual work.'
  ],
  compute(v, ctx) {
    const keyingHours = (num(v, 'invoices') * num(v, 'invoiceMins') + num(v, 'dos') * num(v, 'doMins') + num(v, 'bankPages') * num(v, 'bankMins')) / 60;
    const reworkHours = (num(v, 'invoices') * (num(v, 'errorRate') / 100) * num(v, 'reworkMins')) / 60;
    const yearlyHours = (keyingHours + reworkHours) * 12;
    const yearlyCost = yearlyHours * num(v, 'hourlyCost');
    const reworkCost = reworkHours * 12 * num(v, 'hourlyCost');
    const weekly = yearlyCost / 52;
    const p = price(ctx);
    const weeks = weekly > 0 ? p / weekly : Infinity;
    return {
      rows: [
        { label: 'Hours burned per week', value: formatNumber(yearlyHours / 52, 1) },
        { label: 'Hours burned per year', value: formatNumber(yearlyHours) },
        { label: 'Keying-error rework per year', value: formatMoney(reworkCost, ctx.currency), tone: 'bad' },
        { label: 'Total cost of manual AP per year', value: formatMoney(yearlyCost, ctx.currency), tone: 'headline' },
        {
          label: `PDF Invoice Extractor (${formatMoney(p, ctx.currency)}) pays for itself in`,
          value: Number.isFinite(weeks) ? `${formatNumber(Math.max(weeks, 0.1), 1)} weeks` : 'n/a',
          tone: 'good'
        }
      ],
      headline: `about ${formatNumber(yearlyHours)} hours and ${formatMoney(yearlyCost, ctx.currency)} a year on manual AP`
    };
  }
};

// 4. Clinic No-Show Revenue Leak ------------------------------------------------

const NO_SHOW_DROP = 0.4;

const clinic: KitCalculatorDef = {
  id: 'clinic-no-show',
  currencies: ['MYR', 'USD'],
  groups: [
    {
      inputs: [
        { kind: 'number', id: 'appointments', label: 'Appointments per week', unit: 'count', defaultMyr: 200, min: 0, max: 100000, step: 10 },
        { kind: 'number', id: 'noShowRate', label: 'No-show rate', unit: 'percent', defaultMyr: 15, min: 0, max: 100, step: 1 },
        { kind: 'number', id: 'avgBill', label: 'Average bill or procedure value', unit: 'money', defaultMyr: 150, defaultUsd: 120, min: 0, max: 1000000, step: 10 }
      ]
    }
  ],
  methodology: [
    'Yearly revenue lost = appointments per week × no-show rate × average bill × 52.',
    'Revenue recovered = yearly revenue lost × 40%, the drop in no-shows from automated confirmations, reminders and waitlist backfill.'
  ],
  compute(v, ctx) {
    const missedPerWeek = num(v, 'appointments') * (num(v, 'noShowRate') / 100);
    const yearlyLost = missedPerWeek * num(v, 'avgBill') * 52;
    const recovered = yearlyLost * NO_SHOW_DROP;
    const p = price(ctx);
    const months = recovered > 0 ? p / (recovered / 12) : Infinity;
    return {
      rows: [
        { label: 'Missed appointments per week', value: formatNumber(missedPerWeek, 1) },
        { label: 'Revenue lost to no-shows per year', value: formatMoney(yearlyLost, ctx.currency), tone: 'headline' },
        { label: 'Recovered at a 40% no-show drop', value: formatMoney(recovered, ctx.currency), tone: 'good' },
        {
          label: `Clinic Patient Intake AI (${formatMoney(p, ctx.currency)}) covers its cost in`,
          value: Number.isFinite(months) ? `${formatNumber(Math.max(months, 0.1), 1)} months` : 'n/a'
        }
      ],
      headline: `about ${formatMoney(yearlyLost, ctx.currency)} a year lost to no-shows`
    };
  }
};

export const KIT_CALCULATORS: Record<KitId, KitCalculatorDef> = {
  'whatsapp-lead-leakage': whatsapp,
  'myinvois-readiness': myinvois,
  'manual-ap-cost': manualAp,
  'clinic-no-show': clinic
};

export function defaultValues(def: KitCalculatorDef, currency: Currency): KitValues {
  const values: KitValues = {};
  for (const group of def.groups) {
    for (const input of group.inputs) {
      if (input.kind === 'number') values[input.id] = currency === 'USD' && input.defaultUsd !== undefined ? input.defaultUsd : input.defaultMyr;
      else if (input.kind === 'choice') values[input.id] = input.default;
      else values[input.id] = false;
    }
  }
  return values;
}
