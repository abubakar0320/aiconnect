// Where the focus goes when a module that floats over the page opens or closes (useOverlay.ts): into the
// module when the visitor opens it, back to its button when it closes, and nowhere when the module opened
// again by itself on a page the visitor just loaded, since that page keeps the focus it started with.

// The element the focus moves to, or 'none' when it stays where it is. The opener is the element that held
// the focus before the visitor opened the module, for a module the site opened from its own control.
export type FocusMove = 'field' | 'layer' | 'launcher' | 'opener' | 'none';

export interface OpenChange {
  open: boolean;
  // The module opened again by itself, left open on the page before, which the visitor did not ask for here.
  restored: boolean;
  // The visitor points by touch, where focusing the question box would open the keyboard unasked.
  touch: boolean;
  focusInsideLayer: boolean;
  hasField: boolean;
  hasLauncher: boolean;
  hasOpener: boolean;
}

export function focusAfterOpenChange(change: OpenChange): FocusMove {
  if (change.open) {
    if (change.restored) {
      return 'none';
    }
    return change.touch || !change.hasField ? 'layer' : 'field';
  }
  // A module that opened by itself never took the focus, so closing it leaves a focus that stayed on the
  // page where it is. A focus the visitor took inside goes back to the button, as after any opening.
  if (change.restored && !change.focusInsideLayer) {
    return 'none';
  }
  if (change.hasLauncher) {
    return 'launcher';
  }
  return change.hasOpener ? 'opener' : 'none';
}
