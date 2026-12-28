const VALID_GENDERS = new Set(['male', 'female']);
const VALID_PREFERENCES = new Set(['male', 'female', 'both']);

function isValidMatchingSelection(selection) {
  return Boolean(selection
    && VALID_GENDERS.has(selection.gender)
    && VALID_PREFERENCES.has(selection.preference));
}

function canMatch(userA, userB) {
  if (!isValidMatchingSelection(userA) || !isValidMatchingSelection(userB)) {
    return false;
  }

  const aAcceptsB = userA.preference === 'both' || userA.preference === userB.gender;
  const bAcceptsA = userB.preference === 'both' || userB.preference === userA.gender;
  return aAcceptsB && bAcceptsA;
}

module.exports = { canMatch, isValidMatchingSelection };
