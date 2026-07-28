import type { IntentValue } from "@/content/site";

/**
 * Lets a CTA anywhere on the page preselect the contact form's first step
 * (e.g. the hero's "Schedule a Building Assessment"). A DOM event keeps this
 * to two small client components instead of lifting state over the whole page.
 */
const EVENT = "mainline:intent";

export function requestIntent(intent: IntentValue) {
  window.dispatchEvent(new CustomEvent<IntentValue>(EVENT, { detail: intent }));
}

export function onIntentRequest(handler: (intent: IntentValue) => void) {
  const listener = (event: Event) =>
    handler((event as CustomEvent<IntentValue>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
