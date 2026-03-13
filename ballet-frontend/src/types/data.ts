export interface Admin {
  id: number;
  usuario: string;
  nombre: string;
  creadoEn: string;
}

export interface Bailarin {
  id: number;
  nombre: string;
  email: string;
  telefono?: string;
  genero: 'M' | 'F' | 'Otro';
  activo: boolean;
  creadoEn: string;
}

export interface Vestuario {
  id: number;
  nombre: string;
  descripcion?: string;
  talla?: string;
  genero: 'Hombre' | 'Mujer' | 'Unisex';
  cantidadTotal: number;
  cantidadDisponible: number;
  imagen?: string;
  creadoEn: string;
}

export interface Funcion {
  id: number;
  nombre: string;
  fecha: string;
  lugar?: string;
  descripcion?: string;
  creadoEn: string;
}

export interface Prestamo {
  id: number;
  bailarinId: number;
  bailarinNombre?: string;
  vestuarioId: number;
  vestuarioNombre?: string;
  funcionId: number;
  funcionNombre?: string;
  fechaSolicitud: string;
  fechaDevolucion?: string;
  estado: 'pendiente' | 'aprobado' | 'rechazado' | 'devuelto';
  observaciones?: string;
}

export type VestuarioStatus = 'Hombre' | 'Mujer' | 'Unisex';

export interface CartItem {
  vestuarioId: number;
  vestuario: Vestuario;
  cantidad: number;
}

export interface LoginRequest {
  email?: string;
  password?: string;
  usuario?: string;
}

export interface LoginResponse {
  token: string;
  role: 'Admin' | 'Bailarin';
  user: Bailarin | Admin;
}

export interface RegisterRequest {
  nombre: string;
  email: string;
  telefono?: string;
  genero: string;
  password: string;
}

export interface ApiResponse<T> {
  success?: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}
