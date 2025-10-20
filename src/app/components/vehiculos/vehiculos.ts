import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VehiculoService } from '../../services/vehiculo';
import { Vehiculo } from '../../models/vehiculo';
import { FormularioVehiculo } from '../formulario-vehiculo/formulario-vehiculo';

@Component({
  selector: 'app-vehiculos',
  imports: [CommonModule, FormsModule, FormularioVehiculo],
  templateUrl: './vehiculos.html',
  styleUrl: './vehiculos.scss'
})
export class Vehiculos implements OnInit {
  vehiculos: Vehiculo[] = [];
  vehiculoSeleccionado: Vehiculo | null = null;
  mostrarFormulario = false;
  imagenSeleccionada: string | null = null;
  vehiculoDetalles: Vehiculo | null = null; // Para modal de detalles

  constructor(private vehiculoService: VehiculoService) {}

  ngOnInit() {
    this.vehiculoService.getVehiculos().subscribe(vehiculos => {
      this.vehiculos = vehiculos;
    });
  }

  agregarVehiculo() {
    this.vehiculoSeleccionado = null;
    this.mostrarFormulario = true;
  }

  editarVehiculo(vehiculo: Vehiculo) {
    this.vehiculoSeleccionado = vehiculo;
    this.mostrarFormulario = true;
  }

  eliminarVehiculo(id: number) {
    if (confirm('¿Estás seguro de que quieres eliminar este vehículo?')) {
      this.vehiculoService.eliminarVehiculo(id);
    }
  }

  guardarVehiculo(vehiculo: Vehiculo) {
    if (vehiculo.id) {
      this.vehiculoService.actualizarVehiculo(vehiculo);
    } else {
      this.vehiculoService.agregarVehiculo(vehiculo);
    }
    this.mostrarFormulario = false;
    this.vehiculoSeleccionado = null;
  }

  cancelarFormulario() {
    this.mostrarFormulario = false;
    this.vehiculoSeleccionado = null;
  }

  mostrarImagenGrande(imagen: string): void {
    this.imagenSeleccionada = imagen;
  }

  cerrarImagenGrande(): void {
    this.imagenSeleccionada = null;
  }

  mostrarDetalles(vehiculo: Vehiculo): void {
    this.vehiculoDetalles = vehiculo;
  }

  cerrarDetalles(): void {
    this.vehiculoDetalles = null;
  }
}
