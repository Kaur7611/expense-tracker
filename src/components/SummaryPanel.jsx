import CurrencyConverter from "./CurrencyConverter";

function SummaryPanel({ expenses }) {

  const total = expenses.reduce((sum, expense) => {
    return sum + Number(expense.amount);
  }, 0);

  const categoryTotals = {};

  expenses.forEach((expense) => {

    if (categoryTotals[expense.category]) {
      categoryTotals[expense.category] += Number(expense.amount);
    } else {
      categoryTotals[expense.category] = Number(expense.amount);
    }

  });

  return (
    <div className="bg-[#0B1220] text-white rounded-[32px] p-6 shadow-sm sticky top-5">

      <h2 className="text-2xl font-bold mb-4">
        Expense Summary
      </h2>

      <div className="mb-6">

        <p className="text-gray-300 mb-2">
          Total Expenses
        </p>

        <h3 className="text-4xl font-bold text-[#8BC53F]">
          ${total}
        </h3>

      </div>

      <div className="mb-6">

        <h3 className="text-xl font-semibold mb-3">
          Categories
        </h3>

        <div className="space-y-2">

          {Object.entries(categoryTotals).map(([category, amount]) => (
            <div
              key={category}
              className="flex justify-between bg-white/10 rounded-xl px-4 py-3"
            >
              <span>{category}</span>
              <span>${amount}</span>
            </div>
          ))}

        </div>

      </div>

      <CurrencyConverter total={total} />

    </div>
  );
}

export default SummaryPanel;