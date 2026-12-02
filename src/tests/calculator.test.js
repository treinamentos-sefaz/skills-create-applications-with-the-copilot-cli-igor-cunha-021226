const { add, subtract, multiply, divide } = require('../calculator');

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
