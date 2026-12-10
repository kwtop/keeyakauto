import {englishPath, localeFromPath, SPANISH} from './locale';
import {type SpanishMessages} from './translate';
import catalog from './es.json';
import interfaceCopy from './es-interface.json';
import routeKeys from './es-islands.json';

export function spanishMessages(path: string, additionalKeys: readonly (string | undefined)[] = []): SpanishMessages | undefined {
  if (localeFromPath(path) !== SPANISH) return;
  const keys = (routeKeys as Record<string, string[]>)[englishPath(path)] ?? [];
  const messages = Object.assign({}, interfaceCopy) as SpanishMessages;
  for (const key of [...keys, ...additionalKeys]) {
    if (key && Object.hasOwn(catalog, key)) messages[key] ??= (catalog as SpanishMessages)[key];
  }
  return messages;
}
