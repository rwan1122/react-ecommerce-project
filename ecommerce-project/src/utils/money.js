export function formatMoney(priceCents) {
  if (priceCents >= 0) {
    return `$${(priceCents/100).toFixed(2)}`
  }

  return `-$${(Math.abs(priceCents)/100).toFixed(2)}`
}