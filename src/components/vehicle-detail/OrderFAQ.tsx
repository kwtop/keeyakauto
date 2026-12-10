import {useSiteCopy} from '../../i18n/react';
import type {Vehicle,VehicleVariant} from '../../data/catalog';
import {productEditorial} from '../../data/productEditorial';
export default function OrderFAQ({vehicle,selected,unlisted,focus}:{vehicle:Vehicle;selected?:VehicleVariant;unlisted?:boolean;focus:string}){
 const {t}=useSiteCopy();
 const content=productEditorial(vehicle,focus,{selected,unlisted});
 return <section id={vehicle.kind==='used'?'used-model-questions':'ordering'} className="vd-section vd-faq" data-core-module="faq" aria-labelledby="model-questions"><div className="vd-section-heading"><h2 id="model-questions">{vehicle.kind==='used'?t('Questions about this used {model}', {model:vehicle.name}):t('{model} buying questions', {model:vehicle.name})}</h2></div><div className="vd-faq-list">{content.questions.map(item=><details key={item.q}><summary>{t(item.q)}<span aria-hidden="true">+</span></summary><div>{item.paragraphs.map(paragraph=><p key={paragraph}>{t(paragraph)}</p>)}</div></details>)}</div></section>;
}
