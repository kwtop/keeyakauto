import {vehicleCategoryLabel} from './vehicleCategories';

// Display a natural label without changing catalog values or filter URLs.
export function powertrainLabel(powertrain:string) {
 return powertrain==='Pure Electric'?'Electric':powertrain;
}

// The source folder called Sedan includes both saloons and hatchbacks.
// Keep the existing category/query key; do not present it as a verified body specification.
export function bodyGroupLabel(body:string,_kind:'new'|'used'='new') {
 return body==='Sedan'||body==='MPV'?vehicleCategoryLabel(body):body;
}

const spanishMonth = new Intl.DateTimeFormat('es-419', {month: 'long', year: 'numeric', timeZone: 'UTC'});

export function mileageNumber(kilometres: number, spanish: boolean) {
 const formatted = kilometres.toLocaleString('en-US');
 return spanish ? formatted.replaceAll(',', '\u202f') : formatted;
}

export function registrationMonthLabel(month: string, spanish: boolean) {
 if (!spanish || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return month;
 return spanishMonth.format(new Date(month + '-01T00:00:00Z'));
}
