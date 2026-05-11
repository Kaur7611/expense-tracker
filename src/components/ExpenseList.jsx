import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, deleteExpense }) {

  if (expenses.length === 0) {
    return (
      <div className="bg-white border border-dashed border-gray-300 rounded-[32px] p-10 text-center text-gray-400">

        No expenses added yet.

      </div>
    );
  }

  return (
    <div className="space-y-4">

      {expenses.map((expense, index) => (
        <ExpenseItem
          key={index}
          expense={expense}
          deleteExpense={deleteExpense}
          index={index}
        />
      ))}

    </div>
  );
}

export default ExpenseList;