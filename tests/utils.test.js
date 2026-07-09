// tests/utils.test.js
// Tests unitarios completos para las funciones de utilidades
// Workshop DevOps con Kiro - Carvajal

const {
  validateEmail,
  slugify,
  calculateDiscount,
  formatCurrency
} = require('../src/utils');

/**
 * ================================================
 * Tests para validateEmail
 * ================================================
 */
describe('validateEmail', () => {
  /**
   * Happy path: emails válidos con formatos comunes
   */
  describe('happy path - emails válidos', () => {
    test('debe validar un email básico con dominio .com', () => {
      expect(validateEmail('usuario@ejemplo.com')).toBe(true);
    });

    test('debe validar un email con punto en el nombre', () => {
      expect(validateEmail('test.email@dominio.co')).toBe(true);
    });

    test('debe validar un email con subdominio', () => {
      expect(validateEmail('user123@sub.dominio.com')).toBe(true);
    });
  });

  /**
   * Edge cases: formatos límites y casos especiales
   */
  describe('edge cases - formatos especiales', () => {
    test('debe validar email con números en el nombre', () => {
      expect(validateEmail('usuario123@empresa456.com')).toBe(true);
    });

    test('debe validar email con guión en el nombre', () => {
      expect(validateEmail('nombre-apellido@ejemplo.com')).toBe(true);
    });

    test('debe validar email con guión en el dominio', () => {
      expect(validateEmail('contacto@mi-empresa.com')).toBe(true);
    });

    test('debe validar email con dominio de dos letras (country TLD)', () => {
      expect(validateEmail('user@gmail.co.uk')).toBe(true);
    });
  });

  /**
   * Error cases: inputs inválidos
   */
  describe('error cases - emails inválidos', () => {
    test('debe rechazar email sin dominio', () => {
      expect(validateEmail('usuario@')).toBe(false);
    });

    test('debe rechazar email sin @', () => {
      expect(validateEmail('usuario.ejemplo.com')).toBe(false);
    });

    test('debe rechazar email vacío', () => {
      expect(validateEmail('')).toBe(false);
    });

    test('debe rechazar email solo con espacios', () => {
      expect(validateEmail('   ')).toBe(false);
    });

    test('debe rechazar email con espacios', () => {
      expect(validateEmail('usuario @ejemplo.com')).toBe(false);
    });

    test('debe rechazar null como input', () => {
      expect(validateEmail(null)).toBe(false);
    });

    test('debe rechazar undefined como input', () => {
      expect(validateEmail(undefined)).toBe(false);
    });
  });
});

/**
 * ================================================
 * Tests para slugify
 * ================================================
 */
describe('slugify', () => {
  /**
   * Happy path: conversiones estándar
   */
  describe('happy path - conversiones basicas', () => {
    test('debe convertir texto con espacios a slug', () => {
      expect(slugify('Hola Mundo')).toBe('hola-mundo');
    });

    test('debe convertir texto a minusculas', () => {
      expect(slugify('HOLA MUNDO')).toBe('hola-mundo');
    });

    test('debe mantener texto que ya es slug', () => {
      expect(slugify('texto-slug')).toBe('texto-slug');
    });
  });

  /**
   * Edge cases: caracteres especiales y unicode
   */
  describe('edge cases - caracteres especiales', () => {
    test('debe eliminar tildes de caracteres latinos', () => {
      expect(slugify('Código 2024')).toBe('codigo-2024');
    });

    test('debe eliminar todos los acentos y diacriticos', () => {
      expect(slugify('ÁÉÍÓÚ áéíóú')).toBe('aeiou-aeiou');
    });

    test('debe eliminar caracteres especiales', () => {
      expect(slugify('Test @#$%')).toBe('test');
    });

    test('debe eliminar emojis del texto', () => {
      expect(slugify('Código 2024 🚀')).toBe('codigo-2024');
    });
  });

  /**
   * Error cases: inputs inválidos
   */
  describe('error cases - inputs invalidos', () => {
    test('debe manejar string vacío', () => {
      expect(slugify('')).toBe('');
    });

    test('debe manejar solo espacios', () => {
      expect(slugify('   ')).toBe('');
    });

    test('debe manejar solo caracteres especiales', () => {
      expect(slugify('!!!@@@###')).toBe('');
    });

    test('debe manejar número como input', () => {
      expect(slugify(123)).toBe('123');
    });

    test('debe manejar null como input', () => {
      expect(slugify(null)).toBe('null');
    });
  });
});

/**
 * ================================================
 * Tests para calculateDiscount
 * ================================================
 */
describe('calculateDiscount', () => {
  /**
   * Happy path: cálculos correctos de descuento
   */
  describe('happy path - descuentos validos', () => {
    test('debe calcular 20% de descuento en 100', () => {
      expect(calculateDiscount(100, 20)).toBe(80);
    });

    test('debe calcular 50% de descuento (mitad de precio)', () => {
      expect(calculateDiscount(200, 50)).toBe(100);
    });

    test('debe calcular 10% de descuento en 50', () => {
      expect(calculateDiscount(50, 10)).toBe(45);
    });

    test('debe calcular descuento con decimales', () => {
      expect(calculateDiscount(99.99, 15)).toBeCloseTo(84.99);
    });

    test('debe calcular 0% de descuento (precio original)', () => {
      expect(calculateDiscount(100, 0)).toBe(100);
    });

    test('debe calcular 100% de descuento (gratis)', () => {
      expect(calculateDiscount(100, 100)).toBe(0);
    });
  });

  /**
   * Edge cases: límites de porcentaje
   */
  describe('edge cases - limite de porcentaje', () => {
    test('debe permitir 0% de descuento', () => {
      expect(calculateDiscount(100, 0)).toBe(100);
    });

    test('debe permitir 100% de descuento', () => {
      expect(calculateDiscount(100, 100)).toBe(0);
    });
  });

  /**
   * Error cases: porcentajes inválidos y entradas inválidas
   */
  describe('error cases - porcentaje invalido', () => {
    test('debe lanzar error con porcentaje negativo', () => {
      expect(() => calculateDiscount(100, -10)).toThrow('El porcentaje debe estar entre 0 y 100');
    });

    test('debe lanzar error con porcentaje mayor a 100', () => {
      expect(() => calculateDiscount(100, 150)).toThrow('El porcentaje debe estar entre 0 y 100');
    });

    test('debe lanzar error con precio negativo', () => {
      expect(() => calculateDiscount(-50, 20)).toThrow();
    });

    test('debe lanzar error con valores NaN', () => {
      expect(() => calculateDiscount(NaN, 20)).toThrow();
    });

    test('debe lanzar error con valores infinitos', () => {
      expect(() => calculateDiscount(Infinity, 20)).toThrow();
    });
  });
});

/**
 * ================================================
 * Tests para formatCurrency
 * ================================================
 */
describe('formatCurrency', () => {
  /**
   * Happy path: formateo de moneda
   */
  describe('happy path - formatos de moneda', () => {
    test('debe formatear USD con simbolo $', () => {
      expect(formatCurrency(1000, 'USD')).toBe('$1,000.00');
    });

    test('debe formatear EUR con simbolo €', () => {
      expect(formatCurrency(1000, 'EUR')).toBe('€1,000.00');
    });

    test('debe formatear COP con simbolo COL$', () => {
      expect(formatCurrency(50000, 'COP')).toBe('COL$50,000.00');
    });

    test('debe formatear GBP con simbolo £', () => {
      expect(formatCurrency(1000, 'GBP')).toBe('£1,000.00');
    });

    test('debe formatear JPY con simbolo ¥', () => {
      expect(formatCurrency(1000, 'JPY')).toBe('¥1,000');
    });
  });

  /**
   * Edge cases: valores límite y por defecto
   */
  describe('edge cases - valores limites', () => {
    test('debe formatear 0 como moneda', () => {
      expect(formatCurrency(0, 'USD')).toBe('$0.00');
    });

    test('debe formatear valores decimales', () => {
      expect(formatCurrency(99.99, 'USD')).toBe('$99.99');
    });

    test('debe usar USD como moneda por defecto', () => {
      expect(formatCurrency(1000)).toBe('$1,000.00');
    });

    test('debe formatear valores grandes', () => {
      expect(formatCurrency(1000000, 'USD')).toBe('$1,000,000.00');
    });
  });

  /**
   * Error cases: inputs inválidos
   */
  describe('error cases - inputs invalidos', () => {
    test('debe manejar null como monto', () => {
      expect(() => formatCurrency(null, 'USD')).toThrow();
    });

    test('debe manejar undefined como monto', () => {
      expect(() => formatCurrency(undefined, 'USD')).toThrow();
    });

    test('debe manejar NaN como monto', () => {
      expect(() => formatCurrency(NaN, 'USD')).toThrow();
    });

    test('debe manejar cadena vacia como moneda', () => {
      expect(formatCurrency(1000, '')).toBe('1,000.00');
    });

    test('debe manejar moneda no soportada', () => {
      // Para monedas no soportadas, usa USD por defecto
      expect(formatCurrency(1000, 'XXX')).toContain('1,000');
    });
  });
});