import {siteImage} from './siteImagery';

// Editorial illustrations only. Never a stock, facility or inspection record.
export const exportMedia={
 overview:{...siteImage('port-overview'),alt:'A grey sedan parked in front of a vehicle carrier at a port'},
 inspection:{...siteImage('inspection-detail'),alt:'A gloved hand holding a paint thickness gauge against a car’s front fender'},
 inspectionDetail:{src:'/images/home-coral-preview-20261016/inspection-portrait.webp',small:'/images/home-coral-preview-20261016/inspection-portrait-960.webp',width:1122,height:1402,alt:'Hands holding a tool against a car tyre'},
 shipping:{...siteImage('port-overview'),alt:'A grey sedan parked in front of a vehicle carrier at a port'},
 documents:{...siteImage('quotation-desk'),alt:'Blank papers, a car key and a laptop on a desk'},
 diagnosis:{...siteImage('support-diagnosis'),alt:'A person with a tablet beside a passenger car'},
 shippingDetail:{...siteImage('shipping-portrait'),alt:'A silver sedan beside a vehicle-carrier loading ramp at a port'}
};
