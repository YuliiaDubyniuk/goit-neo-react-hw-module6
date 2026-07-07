import { useState, useEffect } from 'react';
import { nanoid } from 'nanoid';
import ContactForm from './ContactForm/ContactForm';
import SearchBox from './SearchBox/SearchBox';
import ContactList from './ContactList/ContactList';
import initContacts from '../init-contacts.json';
import css from './App.module.css';

function App() {
  const [savedContacts, setContacts] = useState(() => {
    const contacts = window.localStorage.getItem('saved-contacts');
    if (contacts) {
      return JSON.parse(contacts);
    }
    return initContacts;
  });
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    window.localStorage.setItem(
      'saved-contacts',
      JSON.stringify(savedContacts)
    );
  }, [savedContacts]);

  const addContact = contact => {
    const nextId = nanoid(6);

    const newContact = {
      id: nextId,
      ...contact,
    };
    setContacts(prevContacts => [...prevContacts, newContact]);
  };

  const deleteContact = id => {
    setContacts(prev => prev.filter(contact => contact.id !== id));
  };

  const filteredContacts = savedContacts.filter(contact =>
    contact.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <>
      <h1 className={css.title}>Phonebook</h1>
      <ContactForm onAddContact={addContact} />
      <SearchBox value={searchText} handleSearch={setSearchText} />
      <ContactList contacts={filteredContacts} handleDelete={deleteContact} />
    </>
  );
}

export default App;
