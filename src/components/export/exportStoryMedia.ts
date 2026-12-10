import {siteImage} from '../../data/siteImagery';
import {innerGuideImage} from '../../data/innerGuideImages';
// Illustrative reading aids only; these scenes do not establish a transaction or record.
export const recordsScene = {
  ...innerGuideImage('quotation-desk'),
  alt:'A blank sheet and a car key on a desk, with a silver sedan outside',
  caption:''
};

export const shippingLandscape = {
  ...innerGuideImage('port-overview'),
  alt:'A silver sedan at a port with a vehicle carrier and hills in the background',
  caption:''
};

export const reviewScene = {
  ...siteImage('guide-quotation'),
  alt:'A notebook and a car key on a table, with a white SUV outside',
  caption:''
};

export const cabinScene = {
  ...innerGuideImage('cabin-detail'),
  alt:'Ivory front seats and centre console seen through an open car door',
  caption:''
};
