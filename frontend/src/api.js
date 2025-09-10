// base API - in production we assume Nginx proxies /api to backend
const API = {
getUsers: async () => {
const res = await fetch('/api/users');
return res.json();
},
addUser: async (user) => {
const res = await fetch('/api/users', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(user)
});
return res.json();
}
};


export default API;
