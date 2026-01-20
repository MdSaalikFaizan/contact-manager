export default function ContactList({ contacts, onEdit, onDelete }) {
  if (!contacts.length) return <p>No contacts yet.</p>;

  return (
    <div className="grid">
      {contacts.map(c => (
        <div key={c._id} className="card">
          <h4>{c.name}</h4>
          <p><strong>Phone:</strong> {c.phone}</p>
          {c.email && <p><strong>Email:</strong> {c.email}</p>}
          {c.address && <p><strong>Address:</strong> {c.address}</p>}
          <div className="row">
            <button onClick={() => onEdit(c)}>Edit</button>
            <button className="danger" onClick={() => onDelete(c._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}