import {useSiteCopy} from "../i18n/react";
import {Mail,Phone} from 'lucide-react';
import type {ContactMethod} from '../data/inquiry';
import '../styles/contact-method.css';

export default function ContactMethodPicker({value,onChange}:{value:ContactMethod;onChange:(value:ContactMethod)=>void}){
 const {t} = useSiteCopy();
 return <fieldset className="quote-contact-method contact-method-picker">
  <legend className="contact-method-legend">{t("Preferred contact method")}</legend>
  <div className="quote-contact-options contact-method-options">
   <label><input type="radio" name="contactMethod" value="phone" checked={value==='phone'} onChange={()=>onChange('phone')}/><Phone size={17} aria-hidden="true"/><span>{t("WhatsApp / Phone")}</span></label>
   <label><input type="radio" name="contactMethod" value="email" checked={value==='email'} onChange={()=>onChange('email')}/><Mail size={17} aria-hidden="true"/><span>{t("Email")}</span></label>
  </div>
 </fieldset>;
}
