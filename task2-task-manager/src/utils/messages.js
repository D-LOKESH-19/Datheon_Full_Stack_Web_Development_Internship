const EMPTY_BY_FILTER = {
  All: 'No tasks yet. Add your first one above.',
  Active: 'Nothing left to do. Nice work.',
  Completed: 'No completed tasks yet.',
};

export function emptyMessage(filter, query) {
  const needle = query.trim();
  return needle ? `No tasks match “${needle}”.` : EMPTY_BY_FILTER[filter];
}
