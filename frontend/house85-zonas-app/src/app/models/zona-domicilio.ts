export interface ZonaDomicilio {
  _id?: string;
  nombre: string;
  distanciaMinKm: number;
  distanciaMaxKm: number;
  valorDomicilio: number;
  activo: boolean;
  createdAt?: string;
  updatedAt?: string;
}