import { useState } from "react";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryPanel from "./components/SummaryPanel";

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (indexToDelete) => {
    const updatedExpenses = expenses.filter(
      (_, index) => index !== indexToDelete,
    );

    setExpenses(updatedExpenses);
  };

  return (
    <div className="min-h-screenbg-[#f5f7f2] py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-[#0B1220] mb-4">
            Expense Tracker
          </h1>

          <p className="text-gray-600 text-lg">
            Track and organize your expenses effortlessly
          </p>
        </div>

        <ExpenseForm addExpense={addExpense} />

        <div className="grid xl:grid-cols-[2fr_1fr] gap-8 mt-8 items-start">
          <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
            <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
          </div>

          <div className="sticky top-6">
            <SummaryPanel expenses={expenses} />
          </div>
        </div>
      </div>
      <footer className="text-center mt-14 text-gray-500">
        © 2026 Expense Tracker. Built by
        <span className="text-[#8BC53F] font-semibold ml-2">Kamaljit Kaur</span>
      </footer>
    </div>
  );
}

export default App;
