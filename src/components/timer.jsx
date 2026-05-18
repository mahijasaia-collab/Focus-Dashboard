import { useEffect, useState } from "react"

const Timer = () => {

  const [time, setTime] = useState(1500)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {

    let interval

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((prev) => prev - 1)
      }, 1000)
    }

    return () => clearInterval(interval)

  }, [isRunning, time])

  const formatTime = () => {

    const minutes = Math.floor(time / 60)
    const seconds = time % 60

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`
  }

  return (
    <div className="bg-zinc-900 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold mb-4">
        Pomodoro Timer
      </h2>

      <h1 className="text-5xl font-bold mb-6">
        {formatTime()}
      </h1>

      <div className="flex gap-4">

        <button
          onClick={() => setIsRunning(true)}
          className="bg-green-500 px-4 py-2 rounded-xl"
        >
          Start
        </button>

        <button
          onClick={() => setIsRunning(false)}
          className="bg-yellow-500 px-4 py-2 rounded-xl"
        >
          Pause
        </button>

        <button
          onClick={() => {
            setTime(1500)
            setIsRunning(false)
          }}
          className="bg-red-500 px-4 py-2 rounded-xl"
        >
          Reset
        </button>

      </div>
    </div>
  )
}

export default Timer