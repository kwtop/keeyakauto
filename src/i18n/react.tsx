import {createContext, useContext, useMemo, type ComponentType} from 'react';
import {languageHref, SPANISH} from './locale';
import {translate, type SpanishMessages} from './translate';

const Messages = createContext<SpanishMessages | undefined>(undefined);

export function useSiteCopy() {
  const messages = useContext(Messages);
  return useMemo(() => ({
    spanish: Boolean(messages),
    t: (source: string, values?: Record<string, string | number>) => translate(messages, source, values),
    href: (path: string) => messages ? languageHref(path, SPANISH) : path,
  }), [messages]);
}

export function localizable<Props extends object>(Component: ComponentType<Props>) {
  return function LocalizedComponent({messages, ...props}: Props & {messages?: SpanishMessages}) {
    return <Messages.Provider value={messages}><Component {...props as Props}/></Messages.Provider>;
  };
}
