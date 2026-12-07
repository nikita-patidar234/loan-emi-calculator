# Loan EMI Calculator

A responsive loan planning tool that estimates monthly EMI, total interest, and total repayment from the loan amount, annual interest rate, and tenure.

## Features

- Live EMI estimates with input validation and a zero-interest calculation.
- Currency displayed in Indian Rupees.
- Responsive layout for desktop and mobile screens.

## Technologies

React, TypeScript, and Vite.

## Calculation

For principal `P`, monthly rate `r` (annual rate divided by 12 and 100), and `n` monthly payments:

`EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`

When the interest rate is zero, EMI is `P / n`.

## Run locally

Requires Node.js 20.19+ or 22.12+ for the installed Vite version.

```sh
npm install
npm run dev
```

To create a production build, run `npm run build`.

## Example

A ₹25,00,000 loan at 8.5% annual interest for 20 years has an estimated EMI of about ₹21,695.58. Total repayment is about ₹52,06,939.40, including about ₹27,06,939.40 in interest.
