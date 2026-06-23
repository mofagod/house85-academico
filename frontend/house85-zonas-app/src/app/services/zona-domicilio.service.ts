import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ZonaDomicilio } from '../models/zona-domicilio';

interface ZonasResponse {
  mensaje: string;
  total: number;
  zonas: ZonaDomicilio[];
}

interface ZonaResponse {
  mensaje: string;
  zona: ZonaDomicilio;
}

@Injectable({
  providedIn: 'root'
})
export class ZonaDomicilioService {
  private apiUrl = 'http://localhost:4000/api/zonas-domicilio';

  constructor(private http: HttpClient) {}

  obtenerZonas(): Observable<ZonasResponse> {
    return this.http.get<ZonasResponse>(this.apiUrl);
  }

  crearZona(zona: ZonaDomicilio): Observable<ZonaResponse> {
    return this.http.post<ZonaResponse>(this.apiUrl, zona);
  }

  actualizarZona(id: string, zona: ZonaDomicilio): Observable<ZonaResponse> {
    return this.http.put<ZonaResponse>(`${this.apiUrl}/${id}`, zona);
  }

  eliminarZona(id: string): Observable<ZonaResponse> {
    return this.http.delete<ZonaResponse>(`${this.apiUrl}/${id}`);
  }
}