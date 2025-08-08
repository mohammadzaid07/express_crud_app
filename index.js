import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;

let teaData = [];
let nextId = 1;

// Add a new tea
app.post('/teas', (req, res) => {
    const { name, price } = req.body;
    const newTea = { id: nextId++, name, price };
    teaData.push(newTea);
    res.status(201).send(newTea);
})

// Get all teas
app.get('/teas', (req, res) => {
    res.status(200).send(teaData);
})

// Get unique tea with id
app.get('/teas/:id', (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id));
    if (!tea) {
        return res.status(404).send("Tea not found");
    }
    res.status(200).send(tea);
})

// Update a tea 
app.put('/teas/:id', (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id));
    if (!tea) {
        return res.status(404).send("Tea not found");
    }
    const { name, price } = req.body;
    tea.name = name;
    tea.price = price;
    res.status(200).send(tea);
})

// Delete Tea
app.delete('/teas/:id', (req, res) => {
    console.log("Deleted");
    const teaId = teaData.findIndex(t => t.id === parseInt(req.params.id));
    if (teaId === -1) {
        return res.status(404).send("Tea not found");
    }
    teaData.splice(teaId, 1);
    res.status(200).send('Deleted');
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
})