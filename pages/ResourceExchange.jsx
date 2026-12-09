import { useEffect, useMemo, useState } from "react";
import BloodRequestForm from "../components/BloodRequestForm";
import DonorCard from "../components/DonorCard";
import MedicineRequestForm from "../components/MedicineRequestForm";
import "../styles/resource-exchange.css";

const demoDonors = [
  { id: 1, name: "Aarav P.", group: "O+", location: "Pune", distance: "2.1 km" },
  { id: 2, name: "Mira S.", group: "A-", location: "Pune", distance: "3.4 km" },
  { id: 3, name: "Kabir R.", group: "B+", location: "Pune", distance: "5.0 km" },
];
const storageKey = "doomsday-resource-requests";
function readRequests() {
  try { return JSON.parse(localStorage.getItem(storageKey) || "[]"); }
  catch { return []; }
}

export default function ResourceExchange() {
  const [requests, setRequests] = useState(readRequests);
  const [bloodGroup, setBloodGroup] = useState("All");
  const [notice, setNotice] = useState("");
  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(requests)); }, [requests]);
  const filteredDonors = useMemo(
    () => bloodGroup === "All" ? demoDonors : demoDonors.filter((donor) => donor.group === bloodGroup),
    [bloodGroup],
  );
  function addRequest(request) {
    const item = { ...request, id: String(Date.now()), status: "Submitted", createdAt: new Date().toLocaleString() };
    setRequests((current) => [item, ...current]);
    setNotice(request.type + " request submitted.");
    window.setTimeout(() => setNotice(""), 3500);
  }

  return (
    <main className="resource-page">
      <header className="resource-header">
        <div>
          <p className="resource-eyebrow">DOOMSDAY / RESOURCE EXCHANGE</p>
          <h1>Help reaches people faster.</h1>
          <p className="resource-intro">Request blood or essential medicine, and find nearby demo donors.</p>
        </div>
        <span className="demo-badge">DEMO DATA</span>
      </header>
      {notice && <p className="resource-notice" role="status">{notice}</p>}
      <section className="resource-stats" aria-label="Resource exchange summary">
        <div><span>Sample donors</span><strong>{demoDonors.length}</strong></div>
        <div><span>Requests saved here</span><strong>{requests.length}</strong></div>
        <div><span>Coverage</span><strong>Pune</strong></div>
      </section>
      <div className="resource-columns">
        <section className="resource-panel">
          <div className="panel-heading">
            <div><p className="panel-kicker">BLOOD NETWORK</p><h2>Find a donor</h2></div>
            <label className="filter-label">Blood group
              <select value={bloodGroup} onChange={(event) => setBloodGroup(event.target.value)}>
                <option>All</option>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => <option key={group}>{group}</option>)}
              </select>
            </label>
          </div>
          <div className="donor-list">
            {filteredDonors.map((donor) => <DonorCard key={donor.id} donor={donor} />)}
            {filteredDonors.length === 0 && <p className="empty-state">No demo donors match this blood group.</p>}
          </div>
          <BloodRequestForm onSubmit={addRequest} />
        </section>
        <section className="resource-panel">
          <div className="panel-heading">
            <div><p className="panel-kicker">MEDICINE SUPPORT</p><h2>Request medicine</h2></div>
          </div>
          <MedicineRequestForm onSubmit={addRequest} />
          <div className="request-heading"><h2>Recent requests</h2><span>{requests.length}</span></div>
          <div className="request-list">
            {requests.length === 0
              ? <p className="empty-state">Submitted requests will appear here on this device.</p>
              : requests.map((request) => (
                <article className="request-card" key={request.id}>
                  <div className="request-card-top"><span className="request-type">{request.type}</span><span className="status-pill">{request.status}</span></div>
                  <strong>{request.title}</strong><p>{request.details}</p><small>{request.location} · {request.createdAt}</small>
                </article>
              ))}
          </div>
        </section>
      </div>
      <p className="local-note">Prototype only: requests are saved in this browser and are not shared with other devices.</p>
    </main>
  );
}
