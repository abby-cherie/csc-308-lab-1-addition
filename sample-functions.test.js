const myFunctions = require('./sample-functions');

// Tests for div() ...

test('div: normal division', () => {
  expect(myFunctions.div(10, 2)).toBe(5);
});

test('div: decimal result', () => {
  expect(myFunctions.div(5, 2)).toBe(2.5);
});

test('div: divide by zero', () => {
  expect(myFunctions.div(5, 0)).toBe(Infinity);
});

test('div: negative numbers', () => {
  expect(myFunctions.div(-10, 2)).toBe(-5);
});


// Tests for containsNumbers() ...

test('containsNumbers: string with numbers', () => {
  expect(myFunctions.containsNumbers("hello123")).toBe(true);
});

test('containsNumbers: string with no numbers', () => {
  expect(myFunctions.containsNumbers("hello")).toBe(false);
});

test('containsNumbers: empty string', () => {
  expect(myFunctions.containsNumbers("")).toBe(false);
});

test('containsNumbers: numbers only', () => {
  expect(myFunctions.containsNumbers("123")).toBe(true);
});

test('containsNumbers: special characters only', () => {
  expect(myFunctions.containsNumbers("!@#$")).toBe(false);
});

// This is the bug test & it failed ...

test('containsNumbers: string with space should be false', () => {
  expect(myFunctions.containsNumbers(" ")).toBe(false);
});