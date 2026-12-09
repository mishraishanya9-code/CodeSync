export default function DonorCard({ donor }) {
  return (
    <article className="donor-card">
      <div className="donor-avatar" aria-hidden="true">{donor.group}</div>
      <div className="donor-info"><strong>{donor.name}</strong><span>{donor.location} · {donor.distance}</span></div>
      <span className="available-pill">Available</span>
    </article>
  );
}
