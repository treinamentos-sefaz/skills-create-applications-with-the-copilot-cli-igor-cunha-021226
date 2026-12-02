const { add, subtract, multiply, divide, modulo, power, squareRoot } = require('../calculator');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('negative numbers', () => expect(add(-2, -3)).toBe(-5));
  test('mixed signs', () => expect(add(-2, 5)).toBe(3));
  test('zero is the identity', () => expect(add(7, 0)).toBe(7));
  test('decimals', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('result can be negative', () => expect(subtract(4, 10)).toBe(-6));
  test('subtracting a negative', () => expect(subtract(5, -3)).toBe(8));
  test('subtracting zero', () => expect(subtract(7, 0)).toBe(7));
  test('decimals', () => expect(subtract(0.3, 0.1)).toBeCloseTo(0.2));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('negative times positive', () => expect(multiply(-4, 3)).toBe(-12));
  test('negative times negative', () => expect(multiply(-4, -3)).toBe(12));
  test('multiplying by zero', () => expect(multiply(9, 0)).toBe(0));
  test('multiplying by one', () => expect(multiply(9, 1)).toBe(9));
  test('decimals', () => expect(multiply(2.5, 4)).toBe(10));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('non-integer result', () => expect(divide(1, 4)).toBe(0.25));
  test('negative divisor', () => expect(divide(10, -2)).toBe(-5));
  test('zero divided by a number', () => expect(divide(0, 5)).toBe(0));
  test('division by zero throws', () => {
    expect(() => divide(1, 0)).toThrow('Divisão por zero não é permitida.');
  });
  test('zero divided by zero throws', () => {
    expect(() => divide(0, 0)).toThrow();
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('evenly divisible gives 0', () => expect(modulo(10, 5)).toBe(0));
  test('dividend smaller than divisor', () => expect(modulo(2, 5)).toBe(2));
  test('negative dividend keeps its sign', () => expect(modulo(-5, 2)).toBe(-1));
  test('decimals', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('modulo by zero throws', () => {
    expect(() => modulo(5, 0)).toThrow('Módulo por zero não é permitido.');
  });
});

describe('exponentiation (power)', () => {
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('exponent 0 gives 1', () => expect(power(5, 0)).toBe(1));
  test('exponent 1 gives the base', () => expect(power(7, 1)).toBe(7));
  test('negative exponent', () => expect(power(2, -2)).toBe(0.25));
  test('negative base with odd exponent', () => expect(power(-2, 3)).toBe(-8));
  test('negative base with even exponent', () => expect(power(-2, 2)).toBe(4));
  test('fractional exponent', () => expect(power(9, 0.5)).toBe(3));
  test('0 ^ 0 = 1', () => expect(power(0, 0)).toBe(1));
});

describe('square root', () => {
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('√0 = 0', () => expect(squareRoot(0)).toBe(0));
  test('√1 = 1', () => expect(squareRoot(1)).toBe(1));
  test('non-perfect square', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('decimals', () => expect(squareRoot(6.25)).toBe(2.5));
  test('negative number throws', () => {
    expect(() => squareRoot(-4)).toThrow(
      'Não é possível calcular a raiz quadrada de um número negativo.'
    );
  });
});

describe('calculator CLI input validation', () => {
  const calculatorPath = path.join(__dirname, '../calculator.js');

  test('rejects inherited object methods as operations', () => {
    const result = spawnSync(process.execPath, [calculatorPath, 'toString', '1', '1']);

    expect(result.status).toBe(1);
    expect(result.stderr.toString()).toContain('Uso:');
  });

  test('rejects blank operands', () => {
    const result = spawnSync(process.execPath, [calculatorPath, 'add', '', '1']);

    expect(result.status).toBe(1);
    expect(result.stderr.toString()).toContain('Uso:');
  });
});
