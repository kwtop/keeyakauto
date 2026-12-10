import {useSiteCopy} from "../../i18n/react";
import {ArrowRight} from 'lucide-react';

interface Props {
 href:string;
 label:string;
 purpose:'inspection'|'configuration';
}

export default function DetailLink({href,label,purpose}:Props){
 const {href: localeHref} = useSiteCopy();
 return <a className={`vd-text-link vd-text-link--${purpose}`} href={localeHref(href)}>
  <span>{label}</span>
  <ArrowRight size={18} aria-hidden="true"/>
 </a>;
}
