import { useState } from "react";
import { auth, provider } from "./firebase";
import { signInWithPopup, signOut } from "firebase/auth";

console.log("APP JS LOADED");

function App() {
  // 🔐 AUTH STATE
  const [user, setUser] = useState(null);

  // 🌱 CARBON STATES
  const [travel, setTravel] = useState("");
  const [electricity, setElectricity] = useState("");
  const [result, setResult] = useState(null);

  // 🔐 LOGIN
  const login = async () => {
    const res = await signInWithPopup(auth, provider);
    setUser(res.user);
  };

  // 🔐 LOGOUT
  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  // 🌍 CALCULATE CARBON
  const calculate = async () => {
    const res = await fetch("https://carbon-footprint-calculator-yd34.onrender.com/carbon", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        travel_km: Number(travel),
        electricity_kwh: Number(electricity),
      }),
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-96">

        {/* 🔐 AUTH UI */}
        {!user ? (
          <button
            onClick={login}
            className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded mb-4"
          >
            Sign in with Google
          </button>
        ) : (
          <div className="text-center mb-4">
            <p className="text-sm mb-2">
              Logged in as <b>{user.displayName}</b>
            </p>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
            >
              Logout
            </button>
          </div>
        )}

        <h2 className="text-2xl font-bold mb-4 text-center">
          🌍 Carbon Footprint Estimator
        </h2>

        <input
          type="number"
          className="border p-2 w-full mb-3 rounded"
          placeholder="Daily travel (km)"
          value={travel}
          onChange={(e) => setTravel(e.target.value)}
        />

        <input
          type="number"
          className="border p-2 w-full mb-3 rounded"
          placeholder="Daily electricity (kWh)"
          value={electricity}
          onChange={(e) => setElectricity(e.target.value)}
        />

        <button
          onClick={calculate}
          className="bg-green-600 hover:bg-green-700 text-white w-full py-2 rounded"
        >
          Calculate Carbon Footprint
        </button>

        {result && (
          <div className="mt-4">
            <p className="text-lg font-semibold text-center">
              🌱 Daily CO₂: {result.carbon_kg} kg
            </p>

            {result.tips.length > 0 && (
              <ul className="mt-2 text-sm list-disc list-inside">
                {result.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
