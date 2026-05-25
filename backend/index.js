import express from 'express';
import cors from 'cors';

const servidorVacunas = express();
const PORT = 3000;

// Configuraciones necesarias
servidorVacunas.use(cors());
servidorVacunas.use(express.json());

// Tu primera ruta de prueba
servidorVacunas.get('/', (req, res) => {
    res.send('hola tener que acabar mi proyecto de vacunas');
});

// Encender el servidor
servidorVacunas.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
})