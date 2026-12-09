
import { useState } from "react";

function LoanForm({ onSubmitLoan }) {
  const [formData, setFormData] = useState({
    loanAmount: "",
    interestRate: "",
    tenure: ""
  });

  // Store validation errors
  const [errors, setErrors] = useState({
    loanAmount: "",
    interestRate: "",
    tenure: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));

    // Clear the current field's error while typing
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: ""
    }));
  };

  // Validate form fields
  const validateForm = () => {
    const newErrors = {};

    // Loan Amount Validation
    if (formData.loanAmount.trim() === "") {
      newErrors.loanAmount = "Loan amount is required.";
    } else if (!Number.isFinite(Number(formData.loanAmount))) {
      newErrors.loanAmount = "Please enter a valid loan amount.";
    } else if (Number(formData.loanAmount) <= 0) {
      newErrors.loanAmount = "Loan amount must be greater than 0.";
    }

    // Interest Rate Validation
    if (formData.interestRate.trim() === "") {
      newErrors.interestRate = "Interest rate is required.";
    } else if (!Number.isFinite(Number(formData.interestRate))) {
      newErrors.interestRate = "Please enter a valid interest rate.";
    } else if (
      Number(formData.interestRate) < 0 ||
      Number(formData.interestRate) > 100
    ) {
      newErrors.interestRate =
        "Interest rate must be between 0% and 100%.";
    }

    // Tenure Validation
    if (formData.tenure.trim() === "") {
      newErrors.tenure = "Loan tenure is required.";
    } else if (!Number.isFinite(Number(formData.tenure))) {
      newErrors.tenure = "Please enter a valid tenure.";
    } else if (
      Number(formData.tenure) < 1 ||
      Number(formData.tenure) > 30
    ) {
      newErrors.tenure = "Tenure must be between 1 and 30 years.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    // Convert input strings into numbers
    const submittedData = {
      loanAmount: Number(formData.loanAmount),
      interestRate: Number(formData.interestRate),
      tenure: Number(formData.tenure)
    };

    onSubmitLoan(submittedData);

    console.log("Form Data Submitted:", submittedData);
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      loanAmount: "",
      interestRate: "",
      tenure: ""
    });

    setErrors({
      loanAmount: "",
      interestRate: "",
      tenure: ""
    });

    onSubmitLoan(null);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-3">

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-900">
            Loan Details
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Enter your loan information below
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
          📝
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>

        <div className="space-y-5">

          {/* Loan Amount */}
          <div>
            <label
              htmlFor="loanAmount"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Loan Amount
            </label>

            <div className={`flex items-center rounded-xl border bg-slate-50 px-4 ${
              errors.loanAmount
                ? "border-red-500"
                : "border-slate-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50"
            }`}>
              <span className="mr-3 text-lg font-semibold text-slate-400">
                ₹
              </span>

              <input
                type="number"
                id="loanAmount"
                name="loanAmount"
                placeholder="Enter loan amount"
                min="1"
                value={formData.loanAmount}
                onChange={handleChange}
                className="w-full bg-transparent py-3 text-base font-semibold outline-none placeholder:font-normal placeholder:text-slate-400"
              />
            </div>

            {errors.loanAmount && (
              <p className="mt-2 text-xs text-red-500">
                {errors.loanAmount}
              </p>
            )}

            <p className="mt-2 text-xs text-slate-400">
              Enter the principal loan amount in INR
            </p>
          </div>

          {/* Interest Rate */}
          <div>
            <label
              htmlFor="interestRate"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Annual Interest Rate
            </label>

            <div className={`flex items-center rounded-xl border bg-slate-50 px-4 ${
              errors.interestRate
                ? "border-red-500"
                : "border-slate-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50"
            }`}>
              <input
                type="number"
                id="interestRate"
                name="interestRate"
                step="0.01"
                min="0"
                max="100"
                placeholder="Enter interest rate"
                value={formData.interestRate}
                onChange={handleChange}
                className="w-full bg-transparent py-3 text-base font-semibold outline-none placeholder:font-normal placeholder:text-slate-400"
              />

              <span className="ml-3 text-lg font-semibold text-slate-400">
                %
              </span>
            </div>

            {errors.interestRate && (
              <p className="mt-2 text-xs text-red-500">
                {errors.interestRate}
              </p>
            )}

            <p className="mt-2 text-xs text-slate-400">
              Interest rate per annum
            </p>
          </div>

          {/* Tenure */}
          <div>
            <label
              htmlFor="tenure"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Loan Tenure
            </label>

            <div className={`flex items-center rounded-xl border bg-slate-50 px-4 ${
              errors.tenure
                ? "border-red-500"
                : "border-slate-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50"
            }`}>
              <input
                type="number"
                id="tenure"
                name="tenure"
                min="1"
                max="30"
                step="1"
                placeholder="Enter loan tenure"
                value={formData.tenure}
                onChange={handleChange}
                className="w-full bg-transparent py-3 text-base font-semibold outline-none placeholder:font-normal placeholder:text-slate-400"
              />

              <span className="ml-3 text-sm font-semibold text-slate-400">
                Years
              </span>
            </div>

            {errors.tenure && (
              <p className="mt-2 text-xs text-red-500">
                {errors.tenure}
              </p>
            )}

            <p className="mt-2 text-xs text-slate-400">
              Duration of your loan in years
            </p>
          </div>

        </div>

        {/* Buttons */}
        <div className="mt-7 grid grid-cols-2 gap-3">

          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
          >
            Calculate EMI →
          </button>

          <button
            type="button"
            onClick={resetForm}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Reset
          </button>

        </div>

      </form>

    </div>
  );
}

export default LoanForm;
