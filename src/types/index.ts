// Type definitions for the application

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
}

export interface ContactFormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  consent?: string;
}

export interface EmailJSResponse {
  status: number;
  text: string;
}
