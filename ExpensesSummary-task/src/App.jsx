import React, { useState } from "react";
import ExpensesSummaryModal from "./components/ExpensesSummaryModal";

const App = () => {

  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <button onClick={() => setOpenModal(true)} className="bg-blue-500 text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-blue-600 transition" >
        Expenses Summary
      </button>

      <ExpensesSummaryModal isOpen={openModal} onClose={() => setOpenModal(false)}/>

    </div>
  );
};

export default App;