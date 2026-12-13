// Inputs submit a form on Enter by themselves, but <select> does not.
export function submitOnSelectEnter(event) {
  if (event.key === 'Enter' && event.target.tagName === 'SELECT') {
    event.preventDefault();
    event.currentTarget.requestSubmit();
  }
}
