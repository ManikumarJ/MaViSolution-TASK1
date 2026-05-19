import React, { useState } from "react";

const AdditionalExpensesForm = () => {

  // Form State
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({ amount,description, date, });

    alert("Expense Added Successfully!");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg">

      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Additional Expenses
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Amount
          </label>

          <input type="number" placeholder="Enter amount" value={amount} onChange={(e) => setAmount(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Description
          </label>

          <input type="text" placeholder="Enter description" value={description} onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Date
          </label>

          <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button type="submit" className="w-full bg-blue-500 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition duration-300"  >
          Add Expense
        </button>

      </form>
    </div>
  );
};

export default AdditionalExpensesForm;