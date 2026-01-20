const Contact = require('../models/Contact');

exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({ owner: req.user.id }).sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch contacts', error: err.message });
  }
};

exports.createContact = async (req, res) => {
  try {
    const { name, phone, email, address } = req.body;
    const contact = await Contact.create({ name, phone, email, address, owner: req.user.id });
    res.status(201).json(contact);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create contact', error: err.message });
  }
};

exports.updateContact = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Contact.findOneAndUpdate(
      { _id: id, owner: req.user.id },
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Contact not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update contact', error: err.message });
  }
};

exports.deleteContact = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Contact.findOneAndDelete({ _id: id, owner: req.user.id });
    if (!deleted) return res.status(404).json({ message: 'Contact not found' });
    res.json({ message: 'Contact deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete contact', error: err.message });
  }
};