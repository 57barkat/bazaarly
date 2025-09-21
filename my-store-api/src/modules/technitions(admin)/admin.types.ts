export interface TechnicianProfile {
  id: string;
  userId: string;
  bio?: string;
  skills: string[];
  hourlyRate?: number;
  country: string;
  city: string;
  createdAt: Date;
  updatedAt: Date;
}
export interface CreateTechnicianProfileDTO {
  userId: string;
  bio?: string;
  skills: string[];
  hourlyRate?: number;
  country: string;
  city: string;
}
export interface UpdateTechnicianProfileDTO {
  bio?: string;
  skills?: string[];
  hourlyRate?: number;
  country?: string;
  city?: string;
}
// import { Availability } from "./availabilityTypes";
// import { Service } from "./serviceTypes";
// import { Booking } from "./bookingTypes";
// import { Review } from "./reviewTypes";
// import { User } from "./userTypes";

// export interface TechnicianProfileResponse extends TechnicianProfile {
//   user: User;
//   availability: Availability[];
//   services: Service[];
//   bookings: Booking[];
//   reviews: Review[];
// }
