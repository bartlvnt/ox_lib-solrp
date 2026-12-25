/** The two ends of a number for react-hook-form, with the words that say them. */
export function limits(min?: number, max?: number) {
  const say = (n: number) => n.toLocaleString("hu-HU");
  const message = min !== undefined && max !== undefined ? `${say(min)} és ${say(max)} között lehet.` : min !== undefined ? `Legalább ${say(min)} kell.` : max !== undefined ? `Legfeljebb ${say(max)} lehet.` : "";
  return { min: min === undefined ? undefined : { value: min, message }, max: max === undefined ? undefined : { value: max, message } };
}
