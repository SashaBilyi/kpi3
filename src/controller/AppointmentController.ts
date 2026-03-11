
import { Request, Response } from 'express';
import { AppointmentService } from '../service/AppointmentService';

export class AppointmentController {

  constructor(private service: AppointmentService) {}

  getAll = (req: Request, res: Response) => {
    const appointments = this.service.getAll();
    res.status(200).json(appointments); 
  };

  
  getOne = (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const appointment = this.service.getById(id);

    if (!appointment) {
    
      return res.status(404).json({ message: `Appointment with ID ${id} not found` });
    }

    res.status(200).json(appointment);
  };

  create = (req: Request, res: Response) => {
    const { patientName, doctorName, specialty, date } = req.body;

    if (!patientName || !doctorName || !date) {
      return res.status(400).json({ message: "Missing required fields: patientName, doctorName, or date" });
    }

    const newAppointment = this.service.create({
      patientName,
      doctorName,
      specialty: specialty || 'General',
      date
    });

    res.status(201).json(newAppointment); 
  };


  update = (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const updated = this.service.updateStatus(id, status);

    if (!updated) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.status(200).json(updated);
  };


  delete = (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const isDeleted = this.service.remove(id);

    if (!isDeleted) {
      return res.status(404).json({ message: "Appointment not found for deletion" });
    }

    res.status(200).json({ message: "Appointment deleted successfully" });
  };
}