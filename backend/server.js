const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.get('/notes', (req, res) => {
    db.all("SELECT * FROM notes", [], (err, rows) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({ "data": rows });
    });
});

app.post('/notes', (req, res) => {
    const { title, content, tags } = req.body;
    db.run(`INSERT INTO notes (title, content, tags) VALUES (?, ?, ?)`, [title || 'Untitled Note', content || '', tags || ''], function(err) {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "data": { id: this.lastID, title: title || 'Untitled Note', content: content || '', tags: tags || '' }
        });
    });
});

app.put('/notes/:id', (req, res) => {
    const { title, content, tags } = req.body;
    db.run(
        `UPDATE notes set title = COALESCE(?,title), content = COALESCE(?,content), tags = COALESCE(?,tags), updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
        [title, content, tags, req.params.id],
        function(err) {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({
                data: { id: parseInt(req.params.id), title, content, tags }
            });
        }
    );
});

app.delete('/notes/:id', (req, res) => {
    db.run(
        'DELETE FROM notes WHERE id = ?',
        req.params.id,
        function (err) {
            if (err) {
                res.status(400).json({"error": err.message});
                return;
            }
            res.json({"message":"deleted", changes: this.changes})
        }
    );
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
