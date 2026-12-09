import { useState } from "react";

const initial = { medicine: "", quantity: "1", location: "", urgency: "Today" };
export default function MedicineRequestForm({ onSubmit }) {
  const [form, setForm] = useState(initial);
  function update(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  function submit(event) {
    event.preventDefault();
    onSubmit({ type: "Medicine", title: form.medicine, details: form.quantity + " pack(s) · " + form.urgency, location: form.location });
    setForm(initial);
  }
  return (
    <form className="resource-form medicine-form" onSubmit={submit}>
      <label>Medicine name<input name="medicine" value={form.medicine} onChange={update} placeholder="e.g. First-aid supplies" required /></label>
      <div className="form-row">
        <label>Quantity<input name="quantity" type="number" min="1" max="20" value={form.quantity} onChange={update} required /></label>
        <label>Needed by<select name="urgency" value={form.urgency} onChange={update}><option>Today</option><option>Within 2 days</option><option>This week</option></select></label>
      </div>
      <label>City / delivery point<input name="location" value={form.location} onChange={update} placeholder="Pune" required /></label>
      <button className="primary-button" type="submit">Submit medicine request</button>
    </form>
  );
}
