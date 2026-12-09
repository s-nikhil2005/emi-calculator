import { useState } from "react";
import Navbar from "./components/Navbar";
import PageHeader from "./components/PageHeader";
import LoanForm from "./components/LoanForm";
import EMIResult from "./components/EMIResult";

function App() {

  const [loanData, setLoanData] = useState(null);

  const handleLoanSubmit = (data)=>{
    setLoanData(data);
  }


  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800">

      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">

        <PageHeader />

        <section className="grid items-start gap-6 lg:grid-cols-5">
          <LoanForm onSubmitLoan={handleLoanSubmit}/>
          <EMIResult loanData={loanData} />
        </section>

      </main>

    </div>
  );
}

export default App;
