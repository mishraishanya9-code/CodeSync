
import React, { useState } from "react";
import ResourceExchange from "./pages/ResourceExchange.jsx";
import HealthcareWorkspace from "./pages/HealthcareWorkspace.jsx";
import HealthServicesInterface from "./pages/HealthServicesInterface.jsx";
import "./styles/workspace.css";
import { HeartHandshake, Truck, Package, CheckCircle, Clock, Activity } from "lucide-react";

const initialTasks = [
  { id: 1, title: "Hospital Transportation", description: "A patient needs transport to City Care Hospital.", type: "Transport", status: "Open", priority: "High" },
  { id: 2, title: "Medical Supply Delivery", description: "Deliver essential medical supplies to a community centre.", type: "Supplies", status: "Open", priority: "Medium" },
  { id: 3, title: "Elderly Care Assistance", description: "Assist an elderly resident with basic daily needs.", type: "Elderly Care", status: "In Progress", priority: "Medium" }
];

export default function App() {
  const [page, setPage] = useState("support");
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("doomsdayTasks")) || initialTasks;
    } catch {
      return initialTasks;
    }
  });
  const [form, setForm] = useState({ title: "", description: "", type: "Transport" });

  function updateTasks(updated) {
    setTasks(updated);
    localStorage.setItem("doomsdayTasks", JSON.stringify(updated));
  }

  function addRequest(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) return;
    updateTasks([{ ...form, id: Date.now(), status: "Open", priority: "New" }, ...tasks]);
    setForm({ title: "", description: "", type: "Transport" });
  }

  function updateStatus(id, status) {
    updateTasks(tasks.map(task => task.id === id ? { ...task, status } : task));
  }

  const completed = tasks.filter(t => t.status === "Completed").length;
  const active = tasks.filter(t => t.status !== "Completed").length;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand"><span>✦</span> DOOMSDAY</div>
        <p className="side-label">HUMANITARIAN NETWORK</p>
        <button className={page === "interface" ? "nav active" : "nav"} onClick={() => setPage("interface")}>
          <HeartHandshake size={18}/> Care Services Home
        </button>
        <button className={page === "healthcare" ? "nav active" : "nav"} onClick={() => setPage("healthcare")}>
          <Activity size={18}/> Healthcare & Appointments
        </button>
        <button className={page === "resources" ? "nav active" : "nav"} onClick={() => setPage("resources")}>
          <Package size={18}/> Resource Exchange
        </button>
        <button className={page === "support" ? "nav active" : "nav"} onClick={() => setPage("support")}>
          <HeartHandshake size={18}/> Survivor Support
        </button>
        <button className={page === "missions" ? "nav active" : "nav"} onClick={() => setPage("missions")}>
          <Activity size={18}/> Mission Tracker
        </button>
        <div className="sidebar-bottom">GLOBAL RESPONSE NETWORK<br/><span>PROTOTYPE • DEMO MODE</span></div>
      </aside>

      <main className="main">
        {page !== "interface" && <header className="topbar">
          <div><span className="live-dot"></span> NETWORK STATUS: OPERATIONAL</div>
          <span className="user-tag">VOLUNTEER PORTAL</span>
        </header>}

        {page !== "interface" && <><section className="welcome">
          <p className="eyebrow">GLOBAL HUMANITARIAN COMMAND NETWORK</p>
          <h1>{page === "support" ? "Survivor Support" : page === "interface" ? "Care Services Home" : page === "resources" ? "Resource Exchange" : page === "healthcare" ? "Healthcare & Appointments" : "Mission Tracker"}</h1>
          <p>Coordinating community assistance when it matters most.</p>
        </section>

        <section className="stats">
          <div className="stat-card"><span>ACTIVE CASES</span><strong>{active}</strong><small>Awaiting resolution</small></div>
          <div className="stat-card"><span>COMPLETED MISSIONS</span><strong>{completed}</strong><small>Successfully resolved</small></div>
          <div className="stat-card"><span>TOTAL REQUESTS</span><strong>{tasks.length}</strong><small>Community requests</small></div>
        </section></>}

        {page === "interface" ? <div className="health-services-interface"><HealthServicesInterface /></div> : page === "healthcare" ? <div className="healthcare-workspace-scope"><HealthcareWorkspace /></div> : page === "resources" ? <ResourceExchange /> : page === "support" ? (
          <>
            <section className="panel">
              <div className="panel-heading">
                <div><p className="eyebrow">COMMUNITY ASSISTANCE</p><h2>Submit a Support Request</h2></div>
                <HeartHandshake size={25}/>
              </div>
              <form onSubmit={addRequest} className="request-form">
                <label>Request title</label>
                <input value={form.title} onChange={e => setForm({...form, title:e.target.value})} placeholder="e.g. Hospital transportation required" required/>
                <label>Assistance category</label>
                <select value={form.type} onChange={e => setForm({...form, type:e.target.value})}>
                  <option>Transport</option><option>Supplies</option><option>Elderly Care</option><option>Other Assistance</option>
                </select>
                <label>Request details</label>
                <textarea value={form.description} onChange={e => setForm({...form, description:e.target.value})} placeholder="Describe the assistance needed..." required/>
                <button className="primary-btn" type="submit">＋ Submit Request</button>
              </form>
            </section>

            <section className="panel">
              <div className="panel-heading"><div><p className="eyebrow">VOLUNTEER OPERATIONS</p><h2>Available Assistance Tasks</h2></div><Truck size={25}/></div>
              <div className="task-list">
                {tasks.map(task => (
                  <article className="task-card" key={task.id}>
                    <div className="task-icon"><Package size={21}/></div>
                    <div className="task-info">
                      <h3>{task.title}</h3>
                      <p>{task.description}</p>
                      <small>{task.type} · {task.priority} PRIORITY</small>
                    </div>
                    <div className="task-actions">
                      <span className={"status " + task.status.toLowerCase().replace(" ", "-")}>{task.status}</span>
                      {task.status === "Open" && <button onClick={() => updateStatus(task.id, "In Progress")}>Accept Task</button>}
                      {task.status === "In Progress" && <button onClick={() => updateStatus(task.id, "Completed")}>Mark Complete</button>}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        ) : (
          <section className="panel">
            <div className="panel-heading"><div><p className="eyebrow">LIVE CASE OVERVIEW</p><h2>Mission Progress</h2></div><Activity size={25}/></div>
            {tasks.map(task => (
              <div className="mission-row" key={task.id}>
                <div><h3>{task.title}</h3><p>{task.type}</p></div>
                <span className={"status " + task.status.toLowerCase().replace(" ", "-")}>{task.status}</span>
                {task.status === "Completed" ? <CheckCircle color="#70e5a0"/> : <Clock color="#e8ad48"/>}
              </div>
            ))}
            {tasks.length === 0 && <p>No missions have been submitted yet.</p>}
          </section>
        )}

        {page !== "interface" && (<footer>DOOMSDAY NETWORK · HUMANITY FIRST · DEMO DATA ONLY</footer>) }
      </main>
    </div>
  );
}
