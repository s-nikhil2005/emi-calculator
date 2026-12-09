
import { useState } from "react";

function EMIResult({ loanData }) {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");

  // 1. Get loan data from props
  const principal = Number(loanData?.loanAmount || 0);
  const annualRate = Number(loanData?.interestRate || 0);
  const years = Number(loanData?.tenure || 0);

  // 2. Calculate monthly interest rate and tenure
  const monthlyRate = annualRate / 12 / 100;
  const totalMonths = years * 12;

  // 3. Calculate monthly EMI
  const monthlyEMI =
    principal > 0 && totalMonths > 0
      ? monthlyRate === 0
        ? principal / totalMonths
        : (principal *
            monthlyRate *
            Math.pow(1 + monthlyRate, totalMonths)) /
          (Math.pow(1 + monthlyRate, totalMonths) - 1)
      : 0;

  // 4. Calculate total payment and interest
  const totalPayment = monthlyEMI * totalMonths;
  const totalInterest = totalPayment - principal;
  const yearlyEMI = monthlyEMI * 12;

  // 5. Calculate progress bar percentages
  const principalPercentage =
    totalPayment > 0 ? (principal / totalPayment) * 100 : 0;

  const interestPercentage =
    totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;

  // 6. Format currency
  const formatCurrency = (amount) =>
    `₹ ${Math.round(amount).toLocaleString("en-IN")}`;

  // 7. Select repayment amount
  const displayedAmount =
    selectedPeriod === "monthly"
      ? monthlyEMI
      : selectedPeriod === "yearly"
      ? yearlyEMI
      : totalPayment;

  const hasLoanData = principal > 0 && totalMonths > 0;

  return (
    <div className="overflow-hidden rounded-2xl bg-[#10264b] text-white shadow-xl shadow-blue-950/10 lg:col-span-2">

      <div className="p-5 sm:p-6">

        {/* Period Selector */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-blue-200">
            Repayment Amount
          </p>

          <div className="flex rounded-lg bg-white/10 p-1">
            {["monthly", "yearly", "total"].map((period) => (
              <button
                key={period}
                type="button"
                onClick={() => setSelectedPeriod(period)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition sm:px-3 ${
                  selectedPeriod === period
                    ? "bg-blue-500 text-white shadow"
                    : "text-blue-200 hover:text-white"
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Amount */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-blue-200">
              {selectedPeriod === "monthly"
                ? "Your Monthly EMI"
                : selectedPeriod === "yearly"
                ? "Your Yearly EMI"
                : "Your Total Payment"}
            </p>

            <h3 className="mt-2 text-3xl font-bold sm:text-4xl">
              {hasLoanData ? formatCurrency(displayedAmount) : "₹ --"}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-xl">
            ₹
          </div>
        </div>

        <p className="mt-3 text-xs leading-5 text-blue-200">
          {!hasLoanData
            ? "Enter your loan details to calculate your EMI."
            : selectedPeriod === "monthly"
            ? "Your estimated monthly repayment amount."
            : selectedPeriod === "yearly"
            ? "Your estimated yearly repayment amount."
            : "Your complete repayment amount over the entire loan tenure."}
        </p>

        <div className="my-6 h-px bg-white/15"></div>

        {/* Loan Breakdown */}
        <h4 className="mb-4 text-base font-semibold">
          Loan Breakdown
        </h4>

        <div className="space-y-4">
          <ResultRow
            color="bg-blue-400"
            label="Principal Amount"
            value={hasLoanData ? formatCurrency(principal) : "₹ --"}
          />

          <ResultRow
            color="bg-orange-400"
            label="Total Interest"
            value={hasLoanData ? formatCurrency(totalInterest) : "₹ --"}
          />

          <ResultRow
            color="bg-green-400"
            label="Total Payment"
            value={hasLoanData ? formatCurrency(totalPayment) : "₹ --"}
          />
        </div>

        {/* Principal vs Interest */}
        <div className="mt-6">

          <div className="mb-3 flex justify-between text-xs text-blue-200">
            <span>Principal vs Interest</span>
            <span>
              {hasLoanData
                ? `${principalPercentage.toFixed(1)}% / ${interestPercentage.toFixed(1)}%`
                : "--"}
            </span>
          </div>

          <div className="flex h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className="bg-blue-400 transition-all duration-500"
              style={{ width: `${principalPercentage}%` }}
            ></div>

            <div
              className="bg-orange-400 transition-all duration-500"
              style={{ width: `${interestPercentage}%` }}
            ></div>
          </div>

          <div className="mt-3 flex gap-5 text-xs text-blue-200">
            <span>● Principal</span>
            <span>● Interest</span>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="border-t border-white/10 bg-white/5 px-5 py-4 sm:px-6">
        <div className="flex items-start gap-3">
          <span className="text-lg">💡</span>

          <p className="text-xs leading-5 text-blue-100">
            {selectedPeriod === "monthly"
              ? "View your estimated monthly EMI and complete loan repayment breakdown."
              : selectedPeriod === "yearly"
              ? "View your estimated yearly repayment and complete loan repayment breakdown."
              : "View your total loan repayment, including principal and interest."}
          </p>
        </div>
      </div>

    </div>
  );
}

function ResultRow({ color, label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span
          className={`h-3 w-3 shrink-0 rounded-full ${color}`}
        ></span>

        <span className="text-sm text-blue-100">
          {label}
        </span>
      </div>

      <span className="font-semibold">
        {value}
      </span>
    </div>
  );
}

export default EMIResult;
