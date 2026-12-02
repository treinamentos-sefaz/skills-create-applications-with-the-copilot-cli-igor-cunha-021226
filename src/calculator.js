#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - addition       (add, +)       : a + b
 *   - subtraction    (subtract, -)  : a - b
 *   - multiplication (multiply, x)  : a * b
 *   - division       (divide, /)    : a / b (divisão por zero gera erro)
 *   - modulo         (modulo, %)    : resto de a / b (módulo por zero gera erro)
 *   - exponentiation (power, ^)     : base elevada a exponent
 *   - square root    (sqrt)         : raiz quadrada de n (negativo gera erro)
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *   node src/calculator.js sqrt <n>
 *
 * Exemplo:
 *   node src/calculator.js add 2 3   # 5
 */

// Addition: soma dois números
function add(a, b) {
  return a + b;
}

// Subtraction: subtrai b de a
function subtract(a, b) {
  return a - b;
}

// Multiplication: multiplica dois números
function multiply(a, b) {
  return a * b;
}

// Division: divide a por b
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Modulo: resto da divisão de a por b
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Exponentiation: base elevada a exponent
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Square root: raiz quadrada de n
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de um número negativo.');
  }
  return Math.sqrt(n);
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, x: multiply,
  divide, '/': divide,
  modulo, '%': modulo,
  power, '^': power,
  sqrt: squareRoot,
};

function main(args) {
  const [op, rawA, rawB] = args;
  const fn = operations[op];
  const arity = op === 'sqrt' ? 2 : 3;

  if (
    !Object.prototype.hasOwnProperty.call(operations, op) ||
    args.length !== arity ||
    rawA.trim() === '' ||
    (arity === 3 && rawB.trim() === '')
  ) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b>');
    console.error('     node src/calculator.js sqrt <n>');
    process.exit(1);
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (Number.isNaN(a) || (arity === 3 && Number.isNaN(b))) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b>');
    console.error('     node src/calculator.js sqrt <n>');
    process.exit(1);
  }

  try {
    console.log(fn(a, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
