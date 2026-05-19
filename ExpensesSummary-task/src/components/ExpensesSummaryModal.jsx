import React from "react";

const ExpensesSummaryModal = ({ isOpen, onClose }) => {

  // Hide modal if not open
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

      <div className="bg-white w-[90%] max-w-md rounded-2xl shadow-2xl p-8">

        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Expenses Summary
        </h2>

        <div className="space-y-3 text-gray-600">

          <div className="flex justify-between">
            <span>Ticket Fees</span>
            <span>₹2500</span>
          </div>

          <div className="flex justify-between">
            <span>Travel Expenses</span>
            <span>₹4000</span>
          </div>

          <div className="flex justify-between">
            <span>Food Expenses</span>
            <span>₹1500</span>
          </div>

          <hr />

          <div className="flex justify-between font-bold text-lg text-gray-800">
            <span>Total</span>
            <span>₹8000</span>
          </div>

        </div>

        <div className="flex justify-end gap-4 mt-8">

          <button onClick={onClose} className="px-5 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 transition">
            Cancel
          </button>

          <button className="px-5 py-2 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition">
            Confirm
          </button>

        </div>

      </div>
    </div>
  );
};

export default ExpensesSummaryModal;