import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Vehiculo } from '../models/vehiculo';

@Injectable({
  providedIn: 'root'
})
export class VehiculoService {
  private vehiculos: Vehiculo[] = [
    { 
      id: 1, 
      codigo: 'VH001', 
      marca: 'Toyota', 
      placa: 'ABC-123', 
      tipo: 'Sedán', 
      anio: 2022, 
      disponible: true,
      imagen: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=400',
      imagenTipo: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=300',
      danos: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
        'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300'
      ],
      notas: 'Vehículo en buen estado. Pequeño rayón en la puerta trasera izquierda. Necesita revisión de frenos.'
    },
    { 
      id: 2, 
      codigo: 'VH002', 
      marca: 'Honda', 
      placa: 'DEF-456', 
      tipo: 'SUV', 
      anio: 2021, 
      disponible: false,
      imagen: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400',
      imagenTipo: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300',
      danos: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
        'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300',
        'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=300'
      ],
      notas: 'Vehículo en mantenimiento. Múltiples rayones en el parachoques delantero. Revisar sistema de aire acondicionado.'
    },
    { 
      id: 3, 
      codigo: 'VH003', 
      marca: 'Nissan', 
      placa: 'GHI-789', 
      tipo: 'Hatchback', 
      anio: 2023, 
      disponible: true,
      imagen: 'https://images.unsplash.com/photo-1549317336-206569e8475c?w=400',
      imagenTipo: 'https://images.unsplash.com/photo-1549317336-206569e8475c?w=300',
      danos: [],
      notas: 'Vehículo nuevo, sin daños reportados. Excelente estado general.'
    },
    { 
      id: 4, 
      codigo: 'VH004', 
      marca: 'Ford', 
      placa: 'JKL-012', 
      tipo: 'Pickup', 
      anio: 2020, 
      disponible: true,
      imagen: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400',
      imagenTipo: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=300',
      danos: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300'
      ],
      notas: 'Vehículo funcional. Abolladura menor en la caja trasera. Revisar neumáticos.'
    }
  ];

  // URLs de imágenes para diferentes tipos de vehículos
  imagenesTipoVehiculo = {
    'Sedán': 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=300',
    'SUV': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300',
    'Hatchback': 'https://images.unsplash.com/photo-1549317336-206569e8475c?w=300',
    'Pickup': 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=300',
    'Van': 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300',
    'Deportivo': 'https://images.unsplash.com/photo-1544829099-b9a0c47fadab?w=300'
  };

  private vehiculosSubject = new BehaviorSubject<Vehiculo[]>(this.vehiculos);

  getVehiculos(): Observable<Vehiculo[]> {
    return this.vehiculosSubject.asObservable();
  }

  getVehiculosDisponibles(): Observable<Vehiculo[]> {
    return new Observable(observer => {
      const disponibles = this.vehiculos.filter(v => v.disponible);
      observer.next(disponibles);
    });
  }

  agregarVehiculo(vehiculo: Vehiculo): void {
    vehiculo.id = this.vehiculos.length + 1;
    this.vehiculos.push(vehiculo);
    this.vehiculosSubject.next([...this.vehiculos]);
  }

  actualizarVehiculo(vehiculo: Vehiculo): void {
    const index = this.vehiculos.findIndex(v => v.id === vehiculo.id);
    if (index !== -1) {
      this.vehiculos[index] = vehiculo;
      this.vehiculosSubject.next([...this.vehiculos]);
    }
  }

  eliminarVehiculo(id: number): void {
    this.vehiculos = this.vehiculos.filter(v => v.id !== id);
    this.vehiculosSubject.next([...this.vehiculos]);
  }

  getVehiculoPorId(id: number): Vehiculo | undefined {
    return this.vehiculos.find(v => v.id === id);
  }

  getImagenTipoVehiculo(tipo: string): string {
    return this.imagenesTipoVehiculo[tipo as keyof typeof this.imagenesTipoVehiculo] || '';
  }
}
