import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import useDebounce from '../hooks/useDebounce';

const Editor = ({ note, updateNote }) => {
  const [title, setTitle] = useState(note.title || '');
  const [content, setContent] = useState(note.content || '');
  const [tags, setTags] = useState(note.tags || '');
  const [saveStatus, setSaveStatus] = useState('Saved');

  const debouncedTitle = useDebounce(title, 1000);
  const debouncedContent = useDebounce(content, 1000);
  const debouncedTags = useDebounce(tags, 1000);

  useEffect(() => {
    setTitle(note.title || '');
    setContent(note.content || '');
    setTags(note.tags || '');
    setSaveStatus('Saved');
  }, [note.id]);

  useEffect(() => {
    // Only trigger update if something actually changed from the prop values
    if (
      debouncedTitle !== (note.title || '') || 
      debouncedContent !== (note.content || '') || 
      debouncedTags !== (note.tags || '')
    ) {
      setSaveStatus('Saving...');
      updateNote(note.id, { title: debouncedTitle, content: debouncedContent, tags: debouncedTags }).then(() => {
        setSaveStatus('Saved');
      });
    }
  }, [debouncedTitle, debouncedContent, debouncedTags]);

  return (
    <div className="editor-container">
      <div className="editor-pane">
        <div className="editor-header">
          <input 
            className="title-input" 
            value={title} 
            onChange={(e) => { setTitle(e.target.value); setSaveStatus('Unsaved changes'); }} 
            placeholder="Note Title"
          />
          <div className="save-status">{saveStatus}</div>
        </div>
        <input 
          className="tags-input" 
          value={tags} 
          onChange={(e) => { setTags(e.target.value); setSaveStatus('Unsaved changes'); }} 
          placeholder="Tags (e.g. React, JavaScript, Hooks)"
        />
        <textarea 
          className="content-input" 
          value={content} 
          onChange={(e) => { setContent(e.target.value); setSaveStatus('Unsaved changes'); }} 
          placeholder="Type your markdown here..."
        />
      </div>
      <div className="preview-pane">
        <div className="markdown-preview">
          {title && <h1>{title}</h1>}
          {tags && (
            <div className="preview-tags">
              {tags.split(',').map(t => t.trim()).filter(Boolean).map((t, i) => (
                <span key={i} className="tag">{t}</span>
              ))}
            </div>
          )}
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default Editor;
