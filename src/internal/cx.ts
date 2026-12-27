/** Junta classes opcionais sem imprimir os valores falsos. */
export function cx(...values: (string | false | null | undefined)[]) {
  return values.filter(Boolean).join(' ');
}
