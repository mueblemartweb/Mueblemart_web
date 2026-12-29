export function formatMXN(amount: number) {
  return `${amount.toLocaleString("es-MX", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} MXN`;
}

export function formatPrice(amount: number) {
  return amount > 0 ? formatMXN(amount) : "Precio por confirmar";
}
