// Cierre de cortes. Un documento por sede y período: cierres_corte/{anio-periodo-ciclo}__{ciudadId}
//   programas: { [programaId]: [índices de corte cerrados] }   (cierra ese corte en todas las clases del programa)
//   clases:    { [claseId]: { cerrar: [...], abrir: [...] } }   (excepciones por clase: habilitar o cerrar solo esa)
//   cerrados:  [...]                                           (versión anterior: todos los programas de la sede)
// Debe coincidir con la lógica de firestore.rules (corteCerradoParaMiClase).
export const cierreIdDe = (clase) => `${clase.anio}-${clase.periodo}-${clase.ciclo}__${clase.ciudadId}`;

export function cerradoEfectivo(datos, clase, corte) {
  const d = datos || {};
  const ov = (d.clases || {})[clase.id] || {};
  if ((ov.abrir || []).includes(corte)) return false;
  if ((ov.cerrar || []).includes(corte)) return true;
  if (((d.programas || {})[clase.programaId] || []).includes(corte)) return true;
  return (d.cerrados || []).includes(corte);
}
