import React, { useEffect, useState } from 'react';
import API from './api';


function App() {
const [users, setUsers] = useState([]);
const [name, setName] = useState('');
const [email, setEmail] = useState('');


useEffect(() => {
load();
}, []);


async function load() {
try {
const data = await API.getUsers();
setUsers(data);
} catch (err) {
console.error(err);
}
}


async function add(e) {
e.preventDefault();
if (!name || !email) return;
try {
await API.addUser({ name, email });
setName('');
setEmail('');
load();
} catch (err) {
console.error(err);
}
}


return (
<div style={{ padding: 20 }}>
<h1>Users</h1>
<form onSubmit={add} style={{ marginBottom: 20 }}>
<input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
<input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ marginLeft: 8 }} />
<button type="submit" style={{ marginLeft: 8 }}>Add</button>
</form>


<ul>
{users.map(u => (
<li key={u.id}>{u.name} — {u.email}</li>
))}
</ul>
</div>
);
}


export default App;
