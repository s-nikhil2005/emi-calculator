
function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
            ₹
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight">
              EMI<span className="text-blue-600">Wise</span>
            </h1>
            <p className="text-xs text-slate-500">
              Smart Loan Calculator
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 text-sm font-medium text-slate-500 sm:flex">
          <span className="h-2 w-2 rounded-full bg-green-500"></span>
          Simple. Fast. Transparent.
        </div>

        <div className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
          Free Tool
        </div>

      </div>
    </header>
  );
}

export default Navbar;
