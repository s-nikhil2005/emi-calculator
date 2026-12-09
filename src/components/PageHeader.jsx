
function PageHeader() {
  return (
    <section className="mb-10 text-center">

      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
        <span>✦</span>
        PLAN YOUR FINANCES SMARTER
      </div>

      <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
        Loan EMI Calculator
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
        Calculate your monthly loan payments and understand
        your repayment breakdown before making a decision.
      </p>

    </section>
  );
}

export default PageHeader;
