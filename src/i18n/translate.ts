export type SpanishMessages = Record<string, string>;

export function messageKey(text: string): string {
  return text.trim().replace(/\s+/gu, ' ');
}

export function translate(messages: SpanishMessages | undefined, source: string, values?: Record<string, string | number>): string {
  const key = messageKey(source);
  const localized = messages && Object.hasOwn(messages, key)
    ? source.slice(0, source.length - source.trimStart().length) + messages[key] + source.slice(source.trimEnd().length)
    : source;
  return values ? localized.replace(/\{(\w+)\}/g, (whole, name) => Object.hasOwn(values, name) ? String(values[name]) : whole) : localized;
}
