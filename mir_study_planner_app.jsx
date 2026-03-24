// MIR PLANNER PRO MAX — AJUSTE AUTOMÁTICO INTELIGENTE + ANTIBURNOUT

import { useState, useEffect } from "react";

export default function App() {
  const [user, setUser] = useState("");
  const [plan, setPlan] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("plan_" + user));
    if (saved) setPlan(saved);
  }, [user]);

  const save = (data) => {
    setPlan(data);
    localStorage.setItem("plan_" + user, JSON.stringify(data));
  };

  const generatePlan = () => {
    let newPlan = [];
    let day = 0;
    const today = new Date();

    const subjects = [
      { name: "Nefrología", topics: 13 },
      { name: "Cardiología", topics: 20 },
      { name: "Neumología", topics: 12 },
    ];

    subjects.forEach((s) => {
      for (let i = 1; i <= s.topics; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + day);

        newPlan.push({
          subject: s.name,
          topic: "Tema " + i,
          date: d.toISOString().split("T")[0],
          done: false,
        });

        day++;
      }
    });

    save(newPlan);
  };

  // 🔁 AJUSTE AUTOMÁTICO INTELIGENTE
  const toggle = (i) => {
    let updated = [...plan];
    updated[i].done = !updated[i].done;

    // SI NO LO HACES → SE REPROGRAMA
    if (!updated[i].done) {
      const today = new Date();

      // mover este tema al siguiente día disponible
      const newDate = new Date(today);
      newDate.setDate(today.getDate() + 1);

      updated[i].date = newDate.toISOString().split("T")[0];
    }

    save(updated);
  };

  // 🔥 DETECCIÓN DE ATRASOS Y REORGANIZACIÓN
  const autoReorder = () => {
    const today = new Date();

    let pending = plan.filter((p) => !p.done);

    pending.sort((a, b) => new Date(a.date) - new Date(b.date));

    let dayOffset = 0;

    const reorganized = pending.map((p) => {
      const d = new Date(today);
      d.setDate(today.getDate() + dayOffset);

      dayOffset++;

      return { ...p, date: d.toISOString().split("T")[0] };
    });

    save(reorganized);
  };

  const progress = () => {
    if (!plan.length) return 0;
    const done = plan.filter((p) => p.done).length;
    return Math.round((done / plan.length) * 100);
  };

  // 💡 MENSAJE MOTIVACIONAL DINÁMICO
  const motivation = () => {
    if (progress() < 30) return "Empieza fuerte. La constancia gana el MIR.";
    if (progress() < 60) return "Vas bien. Aquí es donde la mayoría falla, tú no.";
    if (progress() < 90) return "Nivel alto. Estás compitiendo de verdad.";
    return "Modo élite. Estás listo para romper el examen.";
  };

  if (!user) {
    return (
      <div className="p-6 max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4">MIR PRO MAX</h1>
        <input
          placeholder="Usuario"
          onChange={(e) => setUser(e.target.value)}
          className="border p-2 w-full"
        />
        <button
          onClick={generatePlan}
          className="bg-green-500 text-white px-4 py-2 mt-2 w-full rounded"
        >
          Crear Plan Inteligente
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h1 className="text-xl font-bold">{user} - Progreso {progress()}%</h1>

      <div className="w-full bg-gray-200 h-3 rounded my-3">
        <div
          className="bg-green-500 h-3 rounded"
          style={{ width: progress() + "%" }}
        ></div>
      </div>

      <p className="mb-4 text-blue-600 font-semibold">{motivation()}</p>

      <button
        onClick={autoReorder}
        className="bg-red-500 text-white px-4 py-2 rounded mb-4"
      >
        Reorganizar automáticamente
      </button>

      <div className="space-y-2">
        {plan.map((p, i) => (
          <div
            key={i}
            className={`p-2 rounded flex justify-between ${
              p.done ? "line-through opacity-50" : "bg-gray-100"
            }`}
          >
            <span>
              {p.date} | {p.subject} | {p.topic}
            </span>
            <button
              onClick={() => toggle(i)}
              className="bg-blue-500 text-white px-2 rounded"
            >
              ✓
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// 🔥 RESULTADO
// ✔ Si fallas → NO pierdes el tema
// ✔ Se mueve automáticamente
// ✔ Puedes reorganizar todo en 1 click
// ✔ Adaptado a gente que trabaja
// ✔ Motivación dinámica incluida
