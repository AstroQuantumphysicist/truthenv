import assert from 'node:assert/strict';
import envFlag, { envFlag as namedEnvFlag, toFlag } from './index.js';
import cjs from './index.cjs';

assert.equal(toFlag('true'), true);
assert.equal(toFlag('TRUE'), true);
assert.equal(toFlag('1'), true);
assert.equal(toFlag('yes'), true);
assert.equal(toFlag('on'), true);
assert.equal(toFlag('enabled'), true);
assert.equal(toFlag('active'), true);
assert.equal(toFlag('ok'), true);

assert.equal(toFlag('false'), false);
assert.equal(toFlag('FALSE'), false);
assert.equal(toFlag('0'), false);
assert.equal(toFlag('no'), false);
assert.equal(toFlag('off'), false);
assert.equal(toFlag('disabled'), false);
assert.equal(toFlag('inactive'), false);
assert.equal(toFlag('nope'), false);
assert.equal(toFlag(''), false);

assert.equal(toFlag(undefined), false);
assert.equal(toFlag(undefined, true), true);
assert.equal(toFlag('whatever', true), true);
assert.equal(namedEnvFlag('X', { env: { X: 'false' } }), false);
assert.equal(envFlag('X', { env: { X: 'on' } }), true);
assert.equal(cjs('X', { env: { X: 'yes' } }), true);

assert.throws(() => envFlag('X', { env: { X: 'maybe' }, strict: true }), TypeError);

assert.equal(toFlag(NaN), false);
assert.equal(toFlag(NaN, true), true);
assert.equal(toFlag(0), false);
assert.equal(toFlag(-0), false);
assert.equal(toFlag(42), true);

console.log('All tests passed.');
