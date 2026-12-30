/**
 * Moves the focus to the first invalid field, so screen readers announce it
 * together with its error message (WCAG 4.1.3).
 */
export function focusFirstInvalid(form: HTMLFormElement) {
  form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
}
