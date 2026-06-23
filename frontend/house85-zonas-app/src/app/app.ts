import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import { ZonaDomicilio } from './models/zona-domicilio';
import { ZonaDomicilioService } from './services/zona-domicilio.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private fb = inject(FormBuilder);
  private zonaService = inject(ZonaDomicilioService);
  private cdr = inject(ChangeDetectorRef);

  titulo = 'House85 Académico - Zonas de domicilio';

  zonas: ZonaDomicilio[] = [];
  mensaje = '';
  tipoMensaje: 'success' | 'danger' | 'warning' | 'info' = 'info';
  zonaEditandoId: string | null = null;
  formularioEnviado = false;
  cargando = false;
  maxDigitosValorDomicilio = 8;
  valorDomicilioMaximo = 99999999;

  zonaForm = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    distanciaMinKm: [0, [Validators.required, Validators.min(0)]],
    distanciaMaxKm: [1, [Validators.required, Validators.min(0)]],
    valorDomicilio: [0, [
      Validators.required,
      Validators.min(0),
      Validators.max(this.valorDomicilioMaximo)
    ]],
    activo: [true, [Validators.required]]
  });

  ngOnInit(): void {
    this.cargarZonas();
  }

  cargarZonas(): void {
    this.cargando = true;
    this.cdr.detectChanges();

    this.zonaService.obtenerZonas().subscribe({
      next: (response) => {
        this.zonas = [...response.zonas];
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error(error);
        this.cargando = false;
        this.mostrarMensaje('Error al consultar las zonas de domicilio', 'danger');
      }
    });
  }

  guardarZona(): void {
    this.formularioEnviado = true;

    if (this.zonaForm.invalid) {
      this.zonaForm.markAllAsTouched();
      this.mostrarMensaje('Revisa los campos obligatorios del formulario', 'warning');
      return;
    }

    const raw = this.zonaForm.getRawValue();

    const zona: ZonaDomicilio = {
      nombre: String(raw.nombre ?? '').trim(),
      distanciaMinKm: Number(raw.distanciaMinKm ?? 0),
      distanciaMaxKm: Number(raw.distanciaMaxKm ?? 0),
      valorDomicilio: Number(raw.valorDomicilio ?? 0),
      activo: Boolean(raw.activo)
    };

    if (!zona.nombre) {
      this.mostrarMensaje('El nombre de la zona es obligatorio', 'warning');
      return;
    }

    if (zona.distanciaMaxKm < zona.distanciaMinKm) {
      this.mostrarMensaje('La distancia máxima no puede ser menor que la mínima', 'warning');
      return;
    }

    if (this.zonaEditandoId) {
      this.zonaService.actualizarZona(this.zonaEditandoId, zona).subscribe({
        next: (response) => {
          this.zonas = this.zonas.map((zonaActual) =>
            zonaActual._id === response.zona._id ? response.zona : zonaActual
          );
          this.cancelarEdicion(false);
          this.mostrarMensaje('Zona actualizada correctamente', 'success');
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error(error);
          this.mostrarMensaje('Error al actualizar la zona', 'danger');
        }
      });

      return;
    }

    this.zonaService.crearZona(zona).subscribe({
      next: (response) => {
        this.zonas = [response.zona, ...this.zonas];
        this.reiniciarFormulario();
        this.mostrarMensaje('Zona creada correctamente', 'success');
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error(error);
        this.mostrarMensaje('Error al crear la zona', 'danger');
      }
    });
  }

  editarZona(zona: ZonaDomicilio): void {
    if (!zona._id) {
      return;
    }

    this.zonaEditandoId = zona._id;

    this.zonaForm.setValue({
      nombre: zona.nombre,
      distanciaMinKm: zona.distanciaMinKm,
      distanciaMaxKm: zona.distanciaMaxKm,
      valorDomicilio: zona.valorDomicilio,
      activo: zona.activo
    });

    this.formularioEnviado = false;
    this.mostrarMensaje('Editando zona seleccionada', 'info');
  }

  eliminarZona(zona: ZonaDomicilio): void {
    if (!zona._id) {
      return;
    }

    const confirmar = confirm(`¿Deseas eliminar la zona "${zona.nombre}"?`);

    if (!confirmar) {
      return;
    }

    this.zonaService.eliminarZona(zona._id).subscribe({
      next: () => {
        this.zonas = this.zonas.filter((zonaActual) => zonaActual._id !== zona._id);
        this.mostrarMensaje('Zona eliminada correctamente', 'success');
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error(error);
        this.mostrarMensaje('Error al eliminar la zona', 'danger');
      }
    });
  }

  cancelarEdicion(mostrarMensaje = true): void {
    this.zonaEditandoId = null;
    this.reiniciarFormulario();

    if (mostrarMensaje) {
      this.mostrarMensaje('Edición cancelada', 'info');
    }
  }

  campoInvalido(campo: string): boolean {
    const control = this.zonaForm.get(campo);
    return Boolean(control && control.invalid && (control.touched || this.formularioEnviado));
  }

  permitirSoloNumeros(event: KeyboardEvent): void {
    const teclasPermitidas = [
      'Backspace',
      'Delete',
      'Tab',
      'ArrowLeft',
      'ArrowRight',
      'Home',
      'End'
    ];

    if (teclasPermitidas.includes(event.key)) {
      return;
    }

    if ((event.ctrlKey || event.metaKey) && ['a', 'c', 'v', 'x'].includes(event.key.toLowerCase())) {
      return;
    }

    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
      return;
    }

    const input = event.target as HTMLInputElement;
    const inicio = input.selectionStart ?? input.value.length;
    const fin = input.selectionEnd ?? input.value.length;
    const reemplazandoTexto = fin > inicio;
    const digitosActuales = input.value.replace(/\D/g, '').length;

    if (digitosActuales >= this.maxDigitosValorDomicilio && !reemplazandoTexto) {
      event.preventDefault();
    }
  }

  normalizarValorDomicilio(event: Event): void {
    const input = event.target as HTMLInputElement;
    const digitos = input.value.replace(/\D/g, '').slice(0, this.maxDigitosValorDomicilio);
    const valor = Number(digitos || 0);

    input.value = digitos;
    this.zonaForm.get('valorDomicilio')?.setValue(valor);
  }

  private reiniciarFormulario(): void {
    this.formularioEnviado = false;

    this.zonaForm.reset({
      nombre: '',
      distanciaMinKm: 0,
      distanciaMaxKm: 1,
      valorDomicilio: 0,
      activo: true
    });

    this.cdr.detectChanges();
  }

  private mostrarMensaje(
    mensaje: string,
    tipo: 'success' | 'danger' | 'warning' | 'info'
  ): void {
    this.mensaje = mensaje;
    this.tipoMensaje = tipo;
    this.cdr.detectChanges();
  }
}
