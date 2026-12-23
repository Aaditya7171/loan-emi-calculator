import EMICalculator from './components/EMICalculator'

function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Loan EMI Calculator
          </h1>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Estimate your monthly instalments and total interest.
          </p>
        </header>

        <EMICalculator />

        <footer className="mt-8 text-center text-xs leading-5 text-slate-500">
          Estimates are based on a fixed interest rate.
          <br />
          Actual repayments may vary depending on your lender.
        </footer>
      </div>
    </main>
  )
}

export default App