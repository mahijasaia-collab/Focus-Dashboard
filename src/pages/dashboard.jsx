const Dashboard = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      
      {/* Sidebar */}
      <div className="w-64 bg-zinc-900 p-5 border-r border-zinc-800">
        <h1 className="text-2xl font-bold mb-10">
          DevFocus
        </h1>

        <ul className="space-y-4">
          <li className="hover:text-cyan-400 cursor-pointer">
            Dashboard
          </li>

          <li className="hover:text-cyan-400 cursor-pointer">
            Pomodoro
          </li>

          <li className="hover:text-cyan-400 cursor-pointer">
            Goals
          </li>

          <li className="hover:text-cyan-400 cursor-pointer">
            Notes
          </li>

          <li className="hover:text-cyan-400 cursor-pointer">
            DSA Tracker
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">

        <h2 className="text-3xl font-bold mb-6">
          Productivity Dashboard
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-2">
              Pomodoro Timer
            </h3>

            <p className="text-zinc-400">
              25:00
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-2">
              Daily Goals
            </h3>

            <p className="text-zinc-400">
              3 goals pending
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-2">
              DSA Progress
            </h3>

            <p className="text-zinc-400">
              Arrays Completed
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Dashboard