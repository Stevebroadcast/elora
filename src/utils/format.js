const eur = new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export const formatPrice = (value) => eur.format(value);

export const lineKey = (id, options = {}) =>
  `${id}::${Object.entries(options)
    .map(([k, v]) => `${k}=${v}`)
    .join('|')}`;

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
