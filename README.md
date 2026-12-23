# Loan EMI Calculator

A responsive React component that calculates monthly loan instalments,
total interest payable and total repayment based on the loan amount,
annual interest rate and tenure.

## What i built

- Real-time EMI calculation
- Input validation with field-specific error messages
- Responsive layout and reset functionality
- Unit tests for calculation and validation logic

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Vitest

## Getting Started

Clone the repository and install dependencies.

```bash
git clone https://github.com/Aaditya7171/loan-emi-calculator.git
cd loan-emi-calculator
npm ci
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |

## Calculation Approach

The calculator uses the standard reducing-balance EMI formula.

```text
EMI = P × r / (1 - (1 + r)^(-n))
```

Where:

- P is the principal loan amount.
- r is the monthly interest rate (annual percentage / 1200).
- n is the loan tenure in months.

Total repayment is calculated by multiplying the monthly EMI
by the number of instalments. Total interest is the difference
between total repayment and the principal.

Zero-interest loans are handled separately by dividing the
principal by the tenure.

Using Math.log1p() and Math.expm1() to
reduce floating-point precision loss for small interest rates.
Monetary values are rounded only for display.

## Assumptions

- Loan amounts are expressed in INR.
- Interest rates are annual and fixed.
- Tenure is expressed in whole months.
- Processing fees, taxes and prepayments are excluded.