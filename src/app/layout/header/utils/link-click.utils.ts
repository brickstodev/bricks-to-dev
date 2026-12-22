/**
 * Tells whether a link click is a plain one, the kind that should close the mobile menu:
 * the main button without Ctrl, Cmd, Shift or Alt.
 * @param event The click event of the link.
 * @returns True for a plain click, false for the middle button or any modifier key.
 */
export function isPlainClick(event: MouseEvent): boolean {
  return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
}
