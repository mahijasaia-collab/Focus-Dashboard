import { useState } from "react"

const Notes = () => {

  const [note, setNote] = useState("")
  const [notes, setNotes] = useState([])

  const addNote = () => {

    if (note.trim() === "") return

    setNotes([...notes, note])
    setNote("")
  }

  return (
    <div className="bg-zinc-900 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold mb-4">
        Notes
      </h2>

      <textarea
        placeholder="Write note..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="w-full p-3 rounded-xl bg-zinc-800 outline-none mb-4"
      />

      <button
        onClick={addNote}
        className="bg-cyan-500 px-4 py-2 rounded-lg mb-4"
      >
        Save Note
      </button>

      <div className="space-y-3">

        {notes.map((item, index) => (
          <div
            key={index}
            className="bg-zinc-800 p-3 rounded-xl"
          >
            {item}
          </div>
        ))}

      </div>

    </div>
  )
}

export default Notes