import { Plus, Search, Trash2, Book } from 'lucide-react';

const Sidebar = ({ notes, activeNoteId, setActiveNoteId, createNote, deleteNote, searchQuery, setSearchQuery }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <Book className="logo-icon" size={24} />
          Markdown Notes
        </div>
        <button className="new-note-btn" onClick={createNote}>
          <Plus size={18} />
          New Note
        </button>
        <div className="search-box">
          <Search className="search-icon" size={16} />
          <input 
            type="text" 
            placeholder="Search notes or tags..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="notes-list">
        {notes.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem', fontSize: '0.875rem' }}>
            No notes found.
          </p>
        ) : (
          notes.map(note => (
            <div 
              key={note.id} 
              className={`note-item ${activeNoteId === note.id ? 'active' : ''}`}
              onClick={() => setActiveNoteId(note.id)}
            >
              <h3>{note.title || 'Untitled Note'}</h3>
              <p>{note.content ? note.content.substring(0, 50) + '...' : 'No additional text'}</p>
              {note.tags && (
                  <div className="note-tags">
                      {note.tags.split(',').slice(0, 3).map(t => t.trim()).filter(Boolean).map((tag, idx) => (
                          <span key={idx} className="tag">{tag}</span>
                      ))}
                  </div>
              )}
              <button 
                className="delete-btn" 
                title="Delete note"
                onClick={(e) => {
                  e.stopPropagation();
                  if(window.confirm('Are you sure you want to delete this note?')) {
                    deleteNote(note.id);
                  }
                }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
