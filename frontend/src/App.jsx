import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Editor from './components/Editor';
import { FileText } from 'lucide-react';
import './index.css';

const API_URL = 'http://localhost:5000/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    fetchNotes();
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await axios.get(API_URL);
      setNotes(res.data.data.reverse()); // latest first or we can order by id desc
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  const createNote = async () => {
    try {
      const res = await axios.post(API_URL, { title: 'Untitled Note', content: '' });
      const newNote = res.data.data;
      setNotes([newNote, ...notes]);
      setActiveNoteId(newNote.id);
    } catch (error) {
      console.error('Error creating note:', error);
    }
  };

  const updateNote = async (id, updatedFields) => {
    // Optimistic UI update
    setNotes(notes.map(note => note.id === id ? { ...note, ...updatedFields } : note));
    
    try {
      return await axios.put(`${API_URL}/${id}`, updatedFields);
    } catch (error) {
      console.error('Error updating note:', error);
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setNotes(notes.filter(note => note.id !== id));
      if (activeNoteId === id) {
        setActiveNoteId(null);
      }
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const activeNote = notes.find(note => note.id === activeNoteId);
  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (note.tags && note.tags.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="app-container">
      <Sidebar 
        notes={filteredNotes} 
        activeNoteId={activeNoteId} 
        setActiveNoteId={setActiveNoteId} 
        createNote={createNote}
        deleteNote={deleteNote}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      
      <main className="main-content">
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        {activeNoteId && activeNote ? (
          <Editor note={activeNote} updateNote={updateNote} />
        ) : (
          <div className="empty-state">
            <FileText size={64} />
            <h2>Select a note or create a new one</h2>
            <p>Your markdown notes will appear here</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
