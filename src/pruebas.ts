// VERSIÓN DE PRUEBAS (repo ramaalonso/pruebas).
// En modo pruebas la app NO escribe en datos reales: no manda pedidos a Google Sheets
// ni a Firebase, y no lee la planilla en vivo (usa una foto con clientes anónimos).
// Todo lo que cargues queda solo en este navegador (localStorage).
export const PRUEBAS: boolean =
  (import.meta as any).env?.VITE_PRUEBAS === '1' ||
  (typeof location !== 'undefined' && /githack\.com$|github\.io$/.test(location.hostname));
