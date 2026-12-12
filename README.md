# EMIWise – Loan EMI Calculator

**A simple, responsive and user-friendly Loan EMI Calculator built with React.js and Tailwind CSS.**

EMIWise is a web-based financial calculator that helps users calculate their monthly loan installments, understand their repayment structure, and analyze the total interest payable over the loan tenure.

The application allows users to enter loan details and instantly view their EMI breakdown, making it easier to understand loan repayment before making financial decisions.

## 🌐 Live Demo

**Live Application:** https://emi-calculator-wheat-nine.vercel.app/

**GitHub Repository:** [Add Your GitHub Repository URL]

## ✨ Features

- **Loan Amount Input:** Enter the principal loan amount.
- **Interest Rate Input:** Specify the annual interest rate.
- **Loan Tenure:** Select the loan repayment duration in years.
- **EMI Calculation:** Calculate monthly EMI using the standard EMI formula.
- **Repayment Breakdown:** View principal amount, total interest, and total payment.
- **Multiple Views:** Switch between monthly, yearly, and total repayment summaries.
- **Input Validation:** Validate loan details before performing calculations.
- **Zero Interest Handling:** Supports EMI calculation even when the interest rate is 0%.
- **Responsive Design:** User-friendly interface across different screen sizes.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Component-based frontend development |
| JavaScript (ES6+) | Application logic and calculations |
| Tailwind CSS | Styling and responsive UI |
| Vite | Development server and build tool |
| Vercel | Application deployment |
| Git & GitHub | Version control and source code management |

## 🧮 EMI Calculation Formula

The application uses the standard Equated Monthly Installment (EMI) formula:

**EMI = P × R × (1 + R)ⁿ / ((1 + R)ⁿ − 1)**

Where:

- **P** = Principal loan amount
- **R** = Monthly interest rate (Annual Interest Rate / 12 / 100)
- **n** = Total number of monthly installments (Loan Tenure × 12)

### Additional Calculations

- **Total Payment** = Monthly EMI × Total Number of Months
- **Total Interest** = Total Payment − Principal Loan Amount

The application also handles a zero-interest scenario separately to avoid division by zero.

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git https://github.com/s-nikhil2005/emi-calculator
```

### 2. Navigate to the Project Directory

```bash
cd EMICalculator
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 5. Build for Production

```bash
npm run build
```

## 📸 Application Preview

The application provides a clean dashboard with two main sections:

- Loan Details – Enter the loan amount, annual interest rate, and loan tenure.
- EMI Results – View monthly EMI and the complete repayment breakdown.

## 🎯 Project Objective

The objective of this project was to develop a practical financial calculator while applying React component architecture, state management, controlled form inputs, input validation, mathematical calculations, and responsive UI development.

## 📸 Application Screenshots

### 1. Loan Calculator Interface

![EMI Calculator](./public/screenshots/image.png)

### 2. EMI Calculation Results

![EMI Results](./public/screenshots/result.png)


## 👨‍💻 Author

**Nikhil Singh**

- GitHub: https://github.com/s-nikhil2005
- LinkedIn: https://www.linkedin.com/in/nikhil-singh-580845284/

---


*Built with React.js, JavaScript and Tailwind CSS.*