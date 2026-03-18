import express from 'express';
const app = express();
const PORT = 3000;

//
app.use(express.static('public'));

//
class HardwareEngine {
    getStatus() {
        return {
            cpu: Math.floor(Math.random() * 100),
            ram: Math.floor(Math.random() * 16),
            temperature: Math.floor(Math.random() * (90 - 30) + 30)
        };
    }
}

const engine = new HardwareEngine();

//
app.get('/api/status', (req, res) => {
    res.json(engine.getStatus());
});

app.listen(PORT, () => {
    console.log('Servidor rodando em http://localhost:${PORT}');
});