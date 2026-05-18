import Timer from "../components/Timer"
import Goals from "../components/Goals"
import Notes from "../components/Notes"

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">

      {/* Sidebar */}
      <div className="w-64 bg-zinc-900 p-5 border-r border-zinc-800">

        <h1 className="text-3xl font-bold mb-10">
          DevFocus
        </h1>

        <ul className="space-y-4 text-zinc-300">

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

        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">

        <h2 className="text-4xl font-bold mb-8">
          Productivity Dashboard
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <Timer />

          <Goals />

          <div className="lg:col-span-2">
            <Notes />
          </div>

        </div>
      </div>
    </div>
  )
}

export default Dashboard