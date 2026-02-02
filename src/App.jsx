import { useState } from "react"

// React Komponente
export default function App() {

  // React State für die Eingabefelder
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  // Funktion beim Absenden des Formulars
  function handleSubmit(e) {
    e.preventDefault() // verhindert Seiten-Neuladen

    console.log("Username:", username)
    console.log("Passwort:", password)

    alert("Daten im Console Log")
  }

  return (

    // Bildschirmhöhe + zentrieren
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      {/* Login Box */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-80"
      >

        {/* Überschrift */}
        <h1 className="text-2xl font-bold mb-6 text-center">
          Login
        </h1>

        {/* Username Input */}
        <input
          type="text"
          placeholder="Benutzername"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border p-2 mb-4 rounded"
        />

        {/* Passwort Input */}
        <input
          type="password"
          placeholder="Passwort"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 mb-6 rounded"
        />

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Anmelden
        </button>

      </form>

    </div>
  )
}
