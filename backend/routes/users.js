// GET /api/users - list users
router.get('/', async (req, res) => {
try {
const [rows] = await pool.query('SELECT id, name, email FROM users');
res.json(rows);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'DB error' });
}
});


// POST /api/users - add user
router.post('/', async (req, res) => {
const { name, email } = req.body;
if (!name || !email) return res.status(400).json({ error: 'name and email required' });
try {
const [result] = await pool.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
res.json({ id: result.insertId, name, email });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'DB error' });
}
});


module.exports = router;
