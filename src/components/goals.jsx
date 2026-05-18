import { useState } from "react"

const Goals = () => {

  const [goal, setGoal] = useState("")
  const [goals, setGoals] = useState([])

  const addGoal = () => {

    if (goal.trim() === "") return

    setGoals([...goals, goal])
    setGoal("")
  }

  return (
    <div className="bg-zinc-900 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold mb-4">
        Daily Goals
      </h2>

      <div className="flex gap-2 mb-4">

        <input
          type="text"
          placeholder="Enter goal..."
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          className="flex-1 p-2 rounded-lg bg-zinc-800 outline-none"
        />

        <button
          onClick={addGoal}
          className="bg-cyan-500 px-4 rounded-lg"
        >
          Add
        </button>

      </div>

      <ul className="space-y-2">

        {goals.map((item, index) => (
          <li
            key={index}
            className="bg-zinc-800 p-2 rounded-lg"
          >
            {item}
          </li>
        ))}

      </ul>
    </div>
  )
}

export default Goals