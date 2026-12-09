import { useState } from "react";

const initial = { group: "O+", units: "1", location: "", urgency: "Today" };

export default function BloodRequestForm({ onSubmit }) {
  const [form, setForm] = useState(initial);
  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }
  function submit(event) {
    event.preventDefault();
    onSubmit({
      type: "Blood",
      title: form.group + " blood request",
      details: form.units + " unit(s) · " + form.urgency,
      location: form.location,
    });
    setForm(initial);
  }
  return (
    <form className="resource-form" onSubmit={submit}>
      <div className="form-title">
        <span className="form-icon" aria-hidden="true">+</span>
        <div><h3>Post a blood request</h3><p>Demo requests only</p></div>
      </div>
      <div className="form-row">
        <label>Blood group
          <select name="group" value={form.group} onChange={update}>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => <option key={group}>{group}</option>)}
          </select>
        </label>
        <label>Units<input name="units" type="number" min="1" max="10" value={form.units} onChange={update} required /></label>
      </div>
      <div className="form-row">
        <label>Needed by
          <select name="urgency" value={form.urgency} onChange={update}>
            <option>Today</option><option>Within 2 days</option><option>This week</option>
          </select>
        </label>
        <label>City / hospital<input name="location" value={form.location} onChange={update} placeholder="Pune" required /></label>
      </div>
      <button className="primary-button" type="submit">Submit blood request</button>
    </form>
  );
}
