
import express from 'express';
import { AppointmentRepository } from './repository/AppointmentRepo';
import { AppointmentService } from './service/AppointmentService';
import { AppointmentController } from './controller/AppointmentController';

const app = express();
app.use(express.json()); 

const repo = new AppointmentRepository();
const service = new AppointmentService(repo);
const controller = new AppointmentController(service);

app.get('/appointments', controller.getAll);
app.get('/appointments/:id', controller.getOne);
app.post('/appointments', controller.create);
app.put('/appointments/:id', controller.update);
app.delete('/appointments/:id', controller.delete);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));