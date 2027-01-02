import { useEffect, type RefObject } from "react";

const PRESS_MS = 140;

/** Presses the drawn key of each character typed in the form's fields, and the
 *  "send" key when the form is submitted. Goes by what was typed and not by the
 *  key on the visitor's keyboard, so it works on a phone and in both languages.
 *  Keys say what they stand for in `data-types`, separated by spaces. */
export function useKeyPresses(ref: RefObject<HTMLFormElement | null>) {
  useEffect(() => {
    const form = ref.current;
    if (!form) return;

    const keys = new Map<string, HTMLElement>();
    for (const key of form.querySelectorAll<HTMLElement>("[data-types]"))
      for (const typed of key.dataset.types!.split(" ")) keys.set(typed, key);

    const timers = new Map<HTMLElement, number>();
    const press = (key: HTMLElement | undefined) => {
      if (!key) return;
      window.clearTimeout(timers.get(key));
      key.dataset.pressed = "";
      timers.set(
        key,
        window.setTimeout(() => delete key.dataset.pressed, PRESS_MS),
      );
    };

    const onInput = (event: Event) => {
      // Choosing a country is an `input` event too, but nothing was typed.
      if (!(event instanceof InputEvent)) return;
      const typed = event.data?.toLowerCase();

      if (event.inputType.startsWith("delete")) press(keys.get("backspace"));
      else if (typed === " ") press(keys.get("space"));
      // The whole of it first: "لا" is one key. Then its last letter, since a
      // phone hands over the word so far.
      else if (typed) press(keys.get(typed) ?? keys.get(typed.slice(-1)));
    };
    const onSubmit = () =>
      form
        .querySelectorAll<HTMLElement>("button[type=submit]")
        .forEach(press);

    form.addEventListener("input", onInput);
    form.addEventListener("submit", onSubmit);
    return () => {
      form.removeEventListener("input", onInput);
      form.removeEventListener("submit", onSubmit);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [ref]);
}
