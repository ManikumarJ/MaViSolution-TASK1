import GroupCard from "./components/GroupCard";

import React from 'react'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Group Cards
      </h1>

      <div className="flex flex-wrap gap-6 justify-center">

        <GroupCard
          title="MS Dhoni"
          icon="🏏"
          summary="Legendary captain known for calm leadership, match-finishing ability, and iconic contributions to Indian cricket."
        />

        <GroupCard
          title="Sanju Samson"
          icon="CSK 🦁"
          summary="Explosive wicketkeeper-batsman admired for elegant stroke play, fearless batting, and strong leadership skills."
        />

        <GroupCard
          title="Shivam Dube."
          icon="CSK 🦁"
          summary="Power-hitting all-rounder recognized for aggressive batting, crucial middle-order performances, and game-changing sixes."
        />

      </div>

    </div>
  );
}

export default App