// Lower-case, collapse whitespace and drop trailing dots/spaces before comparing.
export const normalize = (value) =>
  value
    .normalize('NFC')
    .toLocaleLowerCase('fi')
    .replace(/\s+/g, ' ')
    .replace(/[\s.]+$/, '')
    .trim();

// True when every field holds a different one of the answers, in any order.
// `answers` has one list of accepted spellings per field.
export const isSolved = (values, answers) => {
  if (values.length !== answers.length) return false;

  const given = values.map(normalize);
  const accepted = answers.map((spellings) => spellings.map(normalize));
  const used = accepted.map(() => false);

  const assign = (field) => {
    if (field === given.length) return true;
    return accepted.some((spellings, answer) => {
      if (used[answer] || !spellings.includes(given[field])) return false;
      used[answer] = true;
      if (assign(field + 1)) return true;
      used[answer] = false;
      return false;
    });
  };

  return assign(0);
};
