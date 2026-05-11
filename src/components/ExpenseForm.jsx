import { useState } from "react";

import {
  FiDollarSign,
  FiFileText,
} from "react-icons/fi";

import { MdCategory } from "react-icons/md";

function ExpenseForm({ addExpense }) {

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!name || !amount) return;

    const newExpense = {
      name,
      amount,
      category,
    };

    addExpense(newExpense);

    setName("");
    setAmount("");
    setCategory("Food");
  };

  return (
    <div className="bg-white rounded-[32px] border border-gray-200 shadow-sm p-6">

      <form onSubmit={handleSubmit}>

        <div className="grid lg:grid-cols-4 gap-5">

          <div className="relative">

            <FiFileText className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

            <input
              type="text"
              placeholder="Expense Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-2xl py-4 pl-14 pr-5 outline-none focus:ring-2 focus:ring-[#8BC53F]"
            />

          </div>

          <div className="relative">

            <FiDollarSign className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

            <input
              type="number"
              placeholder="Amount in USD"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-gray-300 rounded-2xl py-4 pl-14 pr-5 outline-none focus:ring-2 focus:ring-[#8BC53F]"
            />

          </div>

          <div className="relative">

            <MdCategory className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-2xl py-4 pl-14 pr-14 outline-none focus:ring-2 focus:ring-[#8BC53F] appearance-none bg-white"
            >
              <option>Food</option>
              <option>Travel</option>
              <option>Marketing</option>
              <option>Utilities</option>
              <option>Other</option>
            </select>

         <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
  ▼
</span>

          </div>

          <button
            type="submit"
           className="bg-[#8BC53F] hover:bg-[#79af33] text-white rounded-2xl font-semibold text-lg py-4 sm:py-0 transition-all duration-200">
            Add Expense
          </button>

        </div>

      </form>

    </div>
  );
}

export default ExpenseForm;