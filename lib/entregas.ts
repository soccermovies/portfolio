// El último pedido nunca baja del cuarto, así que el tercero sigue en el centro.
export const tiemposFijos = [8, 10, 12, 14] as const;
export const minimo = tiemposFijos[3];
export const mediana = tiemposFijos[2];
export const limite = 60;

const sumaFija = tiemposFijos.reduce((suma, minutos) => suma + minutos, 0);
const cantidad = tiemposFijos.length + 1;

export function calcularMedia(ultimo: number) {
  const media = (sumaFija + ultimo) / cantidad;
  return media.toLocaleString('es', { maximumFractionDigits: 1 });
}

export function porcentaje(minutos: number) {
  return `${(minutos / limite) * 100}%`;
}
