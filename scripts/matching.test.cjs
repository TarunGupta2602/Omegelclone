const test = require('node:test');
const assert = require('node:assert/strict');
const { canMatch, isValidMatchingSelection } = require('../lib/matching.cjs');

test('allows mutually accepted opposite-gender preferences', () => {
  assert.equal(
    canMatch(
      { gender: 'male', preference: 'female' },
      { gender: 'female', preference: 'male' },
    ),
    true,
  );
});

test('allows either participant to choose Both', () => {
  assert.equal(
    canMatch(
      { gender: 'male', preference: 'both' },
      { gender: 'female', preference: 'male' },
    ),
    true,
  );
  assert.equal(
    canMatch(
      { gender: 'female', preference: 'both' },
      { gender: 'female', preference: 'both' },
    ),
    true,
  );
});

test('rejects a pair when either preference does not accept the other user', () => {
  assert.equal(
    canMatch(
      { gender: 'male', preference: 'female' },
      { gender: 'female', preference: 'female' },
    ),
    false,
  );
  assert.equal(
    canMatch(
      { gender: 'male', preference: 'male' },
      { gender: 'female', preference: 'male' },
    ),
    false,
  );
});

test('rejects invalid or incomplete selections', () => {
  assert.equal(isValidMatchingSelection({ gender: 'other', preference: 'both' }), false);
  assert.equal(canMatch({ gender: 'male', preference: 'invalid' }, { gender: 'female', preference: 'both' }), false);
});
