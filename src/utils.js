/**
 * Valida el formato de un email
 * @param {string} email - El email a validar
 * @returns {boolean} true si el formato es válido, false en caso contrario
 * @example
 * validateEmail('usuario@ejemplo.com'); // true
 * validateEmail('invalido@'); // false
 */
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * Convierte un texto a un slug URL-friendly
 * @param {string} text - El texto a convertir
 * @returns {string} El slug resultante
 * @example
 * slugify('Hola Mundo!'); // 'hola-mundo'
 * slugify('Código 2024 🚀'); // 'codigo-2024'
 */
function slugify(text) {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '');
}

/**
 * Calcula el precio con descuento
 * @param {number} price - Precio original
 * @param {number} percentage - Porcentaje de descuento (0-100)
 * @returns {number} Precio con descuento aplicado
 * @example
 * calculateDiscount(100, 20); // 80
 * calculateDiscount(50, 10); // 45
 */
function calculateDiscount(price, percentage) {
  if (percentage < 0 || percentage > 100) {
    throw new Error('El porcentaje debe estar entre 0 y 100');
  }
  return price * (1 - percentage / 100);
}

/**
 * Formatea un monto como moneda
 * @param {number} amount - El monto a formatear
 * @param {string} [currency='USD'] - Código de moneda (USD, EUR, COP, etc.)
 * @returns {string} Monto formateado con símbolo de moneda
 * @example
 * formatCurrency(1000, 'USD'); // '$1,000.00'
 * formatCurrency(50000, 'COP'); // 'COL$50,000.00'
 */
function formatCurrency(amount, currency = 'USD') {
  const currencies = {
    USD: { symbol: '$', code: 'en-US' },
    EUR: { symbol: '€', code: 'de-DE' },
    COP: { symbol: 'COL$', code: 'es-CO' },
    GBP: { symbol: '£', code: 'en-GB' },
    JPY: { symbol: '¥', code: 'ja-JP' }
  };

  const config = currencies[currency] || currencies.USD;
  
  return new Intl.NumberFormat(config.code, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

module.exports = {
  validateEmail,
  slugify,
  calculateDiscount,
  formatCurrency
};