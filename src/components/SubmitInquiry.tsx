import {useSiteCopy} from "../i18n/react";
import {CONTACT_MESSAGE_SERVICE,type InquiryDraft} from '../data/inquiry';
import {useInquirySubmission} from './useInquirySubmission';
import InquirySubmissionFields from './InquirySubmissionFields';

export default function SubmitInquiry({draft,onSaved}:{draft:InquiryDraft;onSaved?:(id:string)=>void}){
 const {href: localeHref, t} = useSiteCopy();
 const isContactMessage=draft.service===CONTACT_MESSAGE_SERVICE&&draft.vehicles.length===0;
 const needsName=!isContactMessage&&!draft.name.trim();
 const submission=useInquirySubmission({draft,onSaved,enabled:!needsName});
 if(needsName)return <p className="form-note">{t("Add your name to send this inquiry. ")}<a href={localeHref("/quote/#name")}>{t("Edit your inquiry")}</a></p>;
 if(submission.saved)return <div className="inquiry-receipt" role="status"><h3>{isContactMessage?t("Message received"):t("Inquiry received")}</h3>{!isContactMessage&&<p>{t("Your inquiry has been saved. KEEYAK can now review your requirements and contact you.")}</p>}<p>{isContactMessage?t("Reference:"):t("Inquiry reference:")} <strong>{submission.saved}</strong></p>{!isContactMessage&&<p>{t("An inquiry does not reserve a vehicle or place an order.")}</p>}</div>;
 return <section className="inquiry-send" aria-labelledby="inquiry-send-title">
  <h3 id="inquiry-send-title">{t("Send to KEEYAK")}</h3>
  {!submission.receiptChecked&&<p className="form-note" role="status">{t("Checking this tab's submission status...")}</p>}
  <InquirySubmissionFields submission={submission} isContactMessage={isContactMessage}/>
  <button type="button" className="button button-dark" disabled={!submission.canSubmit} onClick={()=>void submission.submit()}>{submission.busy?t("Sending…"):isContactMessage?t("Send message"):t("Send inquiry")}</button>
 </section>;
}
