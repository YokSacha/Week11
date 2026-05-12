const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const staff = [
    { id: 1, first_name: "Tae", last_name: 'Group 1-1', role: 'Full Stack Developer' },
    { id: 2, first_name: "Poom", last_name: 'Group 1-2', role: 'Tech Lead' },
    { id: 3, first_name: "Wine", last_name: 'Group 1-3', role: 'Senior Business Analyst' },
    { id: 4, first_name: "Fong", last_name: 'Group 1-4', role: 'Data Analyst' },
    { id: 5, first_name: "Lin", last_name: 'Group 1-5', role: 'Business Analyst' },
    { id: 6, first_name: "Yok", last_name: 'Group 1-6', role: 'Project Manager' }
];


app.get('/', (req, res) => {
    res.send("สวัสดียินดีต้อนรับสู่ Generation Thailand");
});


app.get('/staff', (req, res) => {
    res.json(staff);
});

app.get('/staff/:id', (req, res) => {
    const paramId = Number(req.params.id);
    const member = staff.find((s) => s.id === paramId);
    if (member) {
        res.json(member);
    } else {
        res.status(404).json({ message: "Staff not found" });
    }
});

app.listen(port, () => {
    console.log(`Express server running at http://localhost:${port}`);
});