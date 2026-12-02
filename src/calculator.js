#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - addition       (add, +)       : a + b
 *   - subtraction    (subtract, -)  : a - b
 *   - multiplication (multiply, x)  : a * b
 *   - division       (divide, /)    : a / b (divisão por zero gera erro)
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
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

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, x: multiply,
  divide, '/': divide,
};

function main(args) {
  const [op, rawA, rawB] = args;
  const fn = operations[op];
  const a = Number(rawA);
  const b = Number(rawB);

  if (!fn || args.length !== 3 || Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide> <a> <b>');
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

module.exports = { add, subtract, multiply, divide };
