function GroupCard({ title, icon, summary }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-72 hover:shadow-2xl transition duration-300 border border-gray-100">

      <div className="text-5xl mb-4">
        {icon}
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        {title}
      </h2>

      <p className="text-gray-500 text-sm">
        {summary}
      </p>

    </div>
  );
}

export default GroupCard;