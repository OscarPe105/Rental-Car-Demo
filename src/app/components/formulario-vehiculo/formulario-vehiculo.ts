import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Vehiculo } from '../../models/vehiculo';

@Component({
  selector: 'app-formulario-vehiculo',
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario-vehiculo.html',
  styleUrl: './formulario-vehiculo.scss'
})
export class FormularioVehiculo implements OnInit {
  @Input() vehiculo: Vehiculo | null = null;
  @Output() guardar = new EventEmitter<Vehiculo>();
  @Output() cancelar = new EventEmitter<void>();

  vehiculoForm: Vehiculo = {
    id: 0,
    codigo: '',
    marca: '',
    placa: '',
    tipo: '',
    anio: new Date().getFullYear(),
    disponible: true,
    imagen: '',
    imagenTipo: '',
    danos: [],
    notas: ''
  };

  tiposVehiculo = ['Sedán', 'SUV', 'Hatchback', 'Pickup', 'Van', 'Deportivo'];
  imagenSeleccionada: string | null = null;

  ngOnInit() {
    if (this.vehiculo) {
      this.vehiculoForm = { ...this.vehiculo };
    }
  }

  onSubmit() {
    if (this.validarFormulario()) {
      this.guardar.emit(this.vehiculoForm);
    }
  }

  onCancel() {
    this.cancelar.emit();
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.vehiculoForm.imagen = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  getImagenTipoVehiculo(tipo: string): string {
    const imagenesTipo = {
      'Sedán': 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=300',
      'SUV': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300',
      'Hatchback': 'https://images.unsplash.com/photo-1549317336-206569e8475c?w=300',
      'Pickup': 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=300',
      'Van': 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300',
      'Deportivo': 'https://images.unsplash.com/photo-1544829099-b9a0c47fadab?w=300'
    };
    return imagenesTipo[tipo as keyof typeof imagenesTipo] || '';
  }

  onTipoChange(): void {
    if (this.vehiculoForm.tipo) {
      this.vehiculoForm.imagenTipo = this.getImagenTipoVehiculo(this.vehiculoForm.tipo);
    }
  }

  mostrarImagenGrande(imagen: string): void {
    this.imagenSeleccionada = imagen;
  }

  cerrarImagenGrande(): void {
    this.imagenSeleccionada = null;
  }

  onDanosSelected(event: any): void {
    const files = event.target.files;
    if (files) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();
        reader.onload = (e: any) => {
          if (!this.vehiculoForm.danos) {
            this.vehiculoForm.danos = [];
          }
          this.vehiculoForm.danos.push(e.target.result);
        };
        reader.readAsDataURL(file);
      }
    }
  }

  eliminarDano(index: number): void {
    if (this.vehiculoForm.danos) {
      this.vehiculoForm.danos.splice(index, 1);
    }
  }

  private validarFormulario(): boolean {
    return !!(this.vehiculoForm.codigo && 
              this.vehiculoForm.marca && 
              this.vehiculoForm.placa && 
              this.vehiculoForm.tipo && 
              this.vehiculoForm.anio);
  }
}
