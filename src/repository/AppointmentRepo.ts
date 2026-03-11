
import { Appointment } from '../model/Appointment';

export class AppointmentRepository {
  private appointments: Appointment[] = []; 

  findAll(): Appointment[] {
    return this.appointments; 
  }

  findById(id: string): Appointment | undefined {
    return this.appointments.find(a => a.id === id);
  }

  create(appointment: Appointment): Appointment {
    this.appointments.push(appointment); 
    return appointment;
  }

  update(id: string, data: Partial<Appointment>): Appointment | null {
    const index = this.appointments.findIndex(a => a.id === id);
    if (index === -1) return null;
    
    this.appointments[index] = { ...this.appointments[index], ...data }; 
    return this.appointments[index];
  }

  delete(id: string): boolean {
    const initialLength = this.appointments.length;
    this.appointments = this.appointments.filter(a => a.id !== id); 
    return this.appointments.length < initialLength;
  }
}