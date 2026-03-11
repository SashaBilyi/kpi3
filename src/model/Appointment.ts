
export type AppointmentStatus = 'NEW' | 'CONFIRMED' | 'DONE' | 'CANCELLED'; 

export interface Appointment {
  id: string;       
  patientName: string; 
  doctorName: string;
  specialty: string;
  date: string;
  status: AppointmentStatus; 
  createdAt: Date;   
}