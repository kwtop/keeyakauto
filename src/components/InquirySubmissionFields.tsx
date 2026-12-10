import {useSiteCopy} from "../i18n/react";
import type {useInquirySubmission} from './useInquirySubmission';
export default function InquirySubmissionFields({submission,isContactMessage=false}:{submission:ReturnType<typeof useInquirySubmission>;isContactMessage?:boolean}){
 const {href: localeHref, t} = useSiteCopy();
 return <div className="inquiry-submission-fields">
  <label className="inquiry-honeypot" aria-hidden="true">{t("Website")}<input id="inquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off"/></label>
  <label className="inquiry-privacy"><input type="checkbox" checked={submission.accepted} onChange={event=>submission.setAccepted(event.target.checked)}/><span>{isContactMessage ? t('I agree that KEEYAK may save my message and contact me about it. ') : t('I agree that KEEYAK may save my inquiry and contact me about it. ')}<a href={localeHref("/privacy/")} target="_blank" rel="noreferrer">{t("Privacy")}</a></span></label>
  <div ref={submission.widget}/>
  {submission.error&&<div role="alert"><p className="form-error">{t(submission.error)}</p>{submission.errorKind!=='submission'&&<button className="text-link" type="button" onClick={submission.retry}>{submission.errorKind==='service'?t("Try again"):t("Retry security check")}</button>}</div>}
 </div>;
}
