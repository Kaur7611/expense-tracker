function ExpenseItem({ expense, deleteExpense, index }) {

  return (
    <div className="bg-white border border-gray-200 rounded-[32px] p-5 shadow-sm hover:shadow-md transition-all duration-200">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>

          <h3 className="text-xl font-semibold text-[#0B1220]">
            {expense.name}
          </h3>

          <div className="flex items-center gap-3 mt-2">

            <span className="bg-[#eef7df] text-[#79af33] text-sm px-3 py-1 rounded-full">
              {expense.category}
            </span>

          </div>

        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4">

          <p className="text-2xl font-bold text-[#8BC53F]">
            ${expense.amount}
          </p>

          <button
            onClick={() => deleteExpense(index)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default ExpenseItem;