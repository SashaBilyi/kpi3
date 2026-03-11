
import { AppointmentRepository } from '../repository/AppointmentRepo';
import { Appointment } from '../model/Appointment';

export class AppointmentService {
  constructor(private repository: AppointmentRepository) {} 

  getAll() {
    return this.repository.findAll();
  }

  getById(id: string) {
    return this.repository.findById(id);
  }

  create(data: Omit<Appointment, 'id' | 'createdAt' | 'status'>) {
    const newAppointment: Appointment = {
      ...data,
      id: Math.random().toString(36).substring(2, 9), 
      status: 'NEW',
      createdAt: new Date()
    };
    return this.repository.create(newAppointment);
  }

  updateStatus(id: string, status: Appointment['status']) {
    return this.repository.update(id, { status });
  }

  remove(id: string) {
    return this.repository.delete(id);
  }
}