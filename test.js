const { add, multiply } = require('./index');
const assert = require('assert');

assert.strictEqual(add(2, 3), 5, 'add(2, 3) should be 5');
assert.strictEqual(multiply(4, 5), 20, 'multiply(4, 5) should be 20');

console.log('All tests passed!');
