export interface Vehiculo {
  id: number;
  codigo: string;
  marca: string;
  placa: string;
  tipo: string;
  anio: number;
  disponible: boolean;
  imagen?: string; // URL de la imagen subida
  imagenTipo?: string; // URL de imagen del tipo de vehículo
  danos?: string[]; // Array de URLs de fotos de daños/rayones
  notas?: string; // Notas sobre el estado del vehículo
}
