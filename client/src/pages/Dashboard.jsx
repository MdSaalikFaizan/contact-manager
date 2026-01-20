import { useEffect, useState } from 'react';
import api from '../services/api';
import ContactForm from '../components/ContactForm';
import ContactList from '../components/ContactList';

export default function Dashboard() {
  const [contacts, setContacts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const loadContacts = async () => {
    try {
      const { data } = await api.get('/contacts');
      setContacts(data);
    } catch (err) {
      setError('Failed to load contacts');
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const addContact = async (form) => {
    try {
      const { data } = await api.post('/contacts', form);
      setContacts(prev => [data, ...prev]);
      setEditing(null);
    } catch {
      setError('Failed to add contact');
    }
  };

  const updateContact = async (form) => {
    try {
      const { data } = await api.put(`/contacts/${editing._id}`, form);
      setContacts(prev => prev.map(c => c._id === data._id ? data : c));
      setEditing(null);
    } catch {
      setError('Failed to update contact');
    }
  };

  const deleteContact = async (id) => {
    try {
      await api.delete(`/contacts/${id}`);
      setContacts(prev => prev.filter(c => c._id !== id));
    } catch {
      setError('Failed to delete contact');
    }
  };

  return (
    <div className="container">
      <h2>Your Contacts</h2>
      {error && <p className="error">{error}</p>}
      <ContactForm
        onSubmit={editing ? updateContact : addContact}
        initial={editing || null}
      />
      <ContactList
        contacts={contacts}
        onEdit={setEditing}
        onDelete={deleteContact}
      />
    </div>
  );
}