# Chinese EV Charging Compatibility: Ports, Cables and Adapters

## Quick Answer

Check Chinese EV charging compatibility against the AC and DC equipment you intend to use before you choose a vehicle version. For overnight AC, match the fitted inlet, cable and onboard charger to the supply you have. For a GB/T DC car at a CCS2 station, you need a device that works from the CCS2 station to the GB/T car, supports their communication and stays within both sets of electrical limits. Dated inlet photos and the manufacturer's specs narrow down the choices. A matching plug or an advertised peak charging speed isn't proof that the pairing works.

## Which charging ports are fitted to the car you're buying?

Two offers with the same model name don't necessarily describe the same charging setup. For each offer, you want the model year, market version, trim, battery variant and production details. Once the supplier allocates a car, tie those details to its VIN. The seller's quote says what it intends to supply; the matching manual gives you the technical limits, and photos from the car show what's been fitted.

When you review Chinese EV charging port photos, look for a view of the car with the flap open as well as close-ups of each inlet and its labels. You need the VIN from the same inspection so a photo from a different trim doesn't slip into your file. The supplier should identify which inlet is AC and which is DC. The photo shows what is fitted; the labels and matching documentation have to confirm the voltages, protocol versions and charging limits.

Check that the manual or spec sheet matches the car's market, model year and revision. If there isn't an allocated VIN yet, you can agree the proposed spec, but the supplier still needs to show that the car delivered matches it. On our [MG4 sourcing page](https://keeyakauto.com/new-cars/mg/mg4/) and [BYD Seagull sourcing page](https://keeyakauto.com/new-cars/byd/seagull/), we ask you to verify the fitted inlet and AC spec and check DC separately. Use the model pages to ask us about the version on offer, not to infer the inlet on a future delivery.

### How do China-market and export-market versions differ?

You need both sets of charging specs to compare the China-market and export-market versions. Line up the AC inlet, DC inlet, onboard charger, supply configuration and included equipment from each offer, with a document reference for each entry. If only one spec sheet gives the number of AC phases, the other row stays open. Copying a figure across makes the cheaper quote look like it meets a requirement you haven't checked.

An international brochure is fine if its market and variant match the car. A seller shipping from China isn't necessarily offering the manufacturer's export version. If the seller substitutes a trim or production batch, go back to the spec and photos before agreeing to that car. An attractive price on one version doesn't buy the charging equipment shown for another.

## GB/T vs CCS2: Which AC and DC connections do you need?

China's official register gives you two standards to check for GB/T AC vs DC charging: [GB/T 20234.2-2015 for the AC coupler](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=1CABFC2874B7A9C7089442BF8A90CDDA) and [GB/T 20234.3-2023 for the DC coupler](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5928F89DE3DB6FD3FDDC06E709FCC4A2). Likewise, the [CharIN CCS implementation guide](https://www.charin.global/media/pages/technology/ccs-specification/03ae9ffeb0-1696941863/charin_implementation_guide_ccs_basic_v1.1.1.1.pdf) distinguishes Type 2 AC from Combo 2 DC and describes the controls and communication. If a quote just says “GB/T” or “CCS,” you still need the connection for each mode.

EVSE means electric vehicle supply equipment. On AC, the [onboard charger](https://afdc.energy.gov/vehicles/how-do-all-electric-cars-work) converts the incoming AC into DC for the traction battery, so your AC limit depends on the car too. The four setups below show what you need to match before you order.

| Charging setup | What to identify | What must match |
|---|---|---|
| GB/T AC | Fitted AC inlet and the matching vehicle spec | AC supply, cable assembly and onboard-charger limits |
| GB/T DC | Fitted DC inlet and charging protocol | Station output range, current and charging controls the car supports |
| Type 2 AC | Type 2 connection and phases the car supports | EVSE, cable rating and the car's input rating |
| CCS2 DC | Combo 2 connection and charging protocol | Station output range and the car's DC charging requirements |

If your cars return to a depot every night, start with an AC setup that replaces the day's driving energy while they are parked. A high DC peak is no substitute for an AC inlet and cable that work there. If you depend on fast stops between deliveries, check the DC pairing at those stations as well. That's a better test of Chinese EV charging compatibility than a blanket ranking of GB/T and CCS2.

## Will a Type 2-to-GB/T AC cable work at your site?

When you check Type 2 to GB/T AC cable compatibility, look at the station end as well as the car. A socket for a detachable cable isn't the same setup as an EVSE with a fixed lead. Your equipment provider needs to name the assembly intended for the station and the fitted vehicle inlet. A cable sold for a socketed station isn't necessarily suitable for extending or adapting a tethered lead.

The provider should give you the assembly's voltage rating, continuous current, supported phases and operating conditions against the vehicle and EVSE specs. You also need written confirmation for charging-control signals, connection detection and locking. The public description of [IEC 61851-1:2017](https://webstore.iec.ch/en/publication/33644) covers controls, cable protection, adapters and proximity and current coding. That's why two ends that fit aren't enough. The standard's description isn't a certificate for the cable on your quote.

Your installer or qualified equipment provider should document the protective-earth continuity and protective-device checks at handover, following the equipment instructions and local rules. If the equipment doesn't detect or lock the connection as required, keep it out of use until the provider resolves it. Improvised wiring or bypassing a control isn't a way to make an unsuitable cable work.

There's a practical side to Chinese EV charging cable compatibility too: the lead has to reach the inlet without being pulled tight when you park where you intend to charge. The provider's handling, storage and inspection instructions need to suit the site. For a fleet, keep the part number with the car and EVSE spec so a replacement order doesn't change the pairing without anyone noticing.

A higher current marking doesn't turn an AC connection into DC fast charging or let you raise the installation setting. It doesn't raise the car's onboard-charger limit either. Select the cable for the limits and controls of the equipment you have, then confirm the pairing before relying on it at the site.

## How do you check CCS2 to GB/T adapter compatibility?

Your request for a DC adapter should name both ends in order: CCS2 station connector into the conversion device, then out to the car's GB/T DC inlet. A product sold to charge a CCS2 car from a GB/T station goes the other way. Unless the manufacturer documents the direction you need, leave it out of the quote.

The provider should identify the manufacturer, model, hardware revision and serial number being supplied, plus the supported vehicle versions and stations. You need the manual and operating limits for that unit, not a brand list in a marketplace listing. For example, [Panyuan's CCS2-to-GB/T DC adapter page](https://www.panyuansmart.com/en/products/ccs2-to-gbt-dc-adaptor) names the CCS2 station end and GB/T vehicle end and describes PLC/CAN communication and software management. Those are the manufacturer's claims about that device, not an independent approval of your combination.

You need answers from three places before basing your operation on an adapter. The equipment provider needs to support the pairing. The vehicle maker needs to say whether the intended use is permitted under its instructions and what it means for the warranty. The operator has to accept the device at the station you intend to use. An equipment vendor's supported-vehicle list isn't the station operator's permission.

Protocol conversion isn't the same as changing the DC voltage. Unless the maker documents DC/DC conversion for the proposed device, don't count on it fixing a mismatch between the station's output range and the car's needs. If those ranges don't work together, defer the pairing and ask for equipment or a vehicle version that meets the requirement.

## Which protocols and firmware does the pairing need?

For Chinese EV charging protocol compatibility, both the vehicle and charger have to exchange the messages that control a session. [CharIN explains why a physical adapter](https://www.charin.global/faq-section/) can't make a car that uses CAN charging communication talk to a station using PLC and ISO 15118. A cross-system DC setup needs supported communication conversion as well as a connection rated for the power.

The provider needs to say which protocols and versions the car and station implement. China's register lists [GB/T 27930-2023](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=6ECF725CD2BCCA2819082279F6B2E243) for digital communication between an off-board charger and an EV. Seeing that number in the register doesn't tell you what an older car or installed charger is running, or whether the adapter supports it.

Keep the car's available software identifier, the station's hardware and software versions and the adapter's firmware with the test results. You'll need them to review Chinese EV charger firmware compatibility if something changes. The [Panyuan manual](https://cdn.sanity.io/files/l6ssumwd/production/ac29b94d695771198d264219a9a8e8f5f7b61678.pdf), for example, says to check the upgrade file version with after-sales staff and explains how to retrieve charging logs for that device. For your purchase, find out who supplies the right updates and whether they'll support the same car and station after a change.

If charging fails, the providers will need the error, session logs and the versions used to diagnose it. Once they propose a hardware or software correction, agree which combinations need another supervised session. A success logged on the previous version only covers that setup; identical-looking hardware doesn't make it safe to carry the test over to new firmware.

## How much AC or DC power will the car take?

To check Chinese EV charger voltage requirements, start with the working range, not the nominal battery voltage in the brochure. On AC, compare the car's input voltage, frequency, phases and current with what the installation provides. On DC, look at the voltage the car calls for across the planned session and whether the station and any equipment in between can supply it.

Peak current isn't continuous current. In its [charging-inlet documentation](https://www.phoenixcontact.com/en-lt/industries/e-mobility/ccs-charging-inlet), Phoenix Contact distinguishes continuous current from a boost whose duration depends on the installation and environment. That's a rating for the inlet component, so don't use the boost figure as the car's expected charging performance.

### AC example: What limits a 230 V supply?

Suppose an assessed installation provides single-phase 230 V at 32 A with a suitable EVSE and cable. At a power factor of one, the simplified input ceiling is **230 V × 32 A ÷ 1,000 = 7.36 kW**. If the car accepts only 6.6 kW on that supply, 6.6 kW is the upper limit even though the supply could provide more. If load management gives you 16 A instead, the simplified supply ceiling falls to **230 × 16 ÷ 1,000 = 3.68 kW**, now below the car's limit.

These are hypothetical input limits before conversion losses and auxiliary loads, not battery charging rates or approval to use a circuit. When you compare Chinese EV onboard charger power, get the value for the phases and current you can supply. A three-phase wallbox rating doesn't tell you what a car will draw on a single-phase connection. Work from the available power when you decide whether the car can refill enough during your parking window.

### DC example: What does a 150 A limit do?

Suppose the station, car and adapter are known to work together at 400 V at a given moment. The station has 200 A available at that voltage and the car asks for 180 A, but the adapter's continuous limit under those conditions is 150 A. If the system communicates and enforces that limit, the ceiling at that moment is **400 V × 150 A ÷ 1,000 = 60 kW**, before other restrictions. If the car later requests 100 A while the voltage is still 400 V, the ceiling drops to **40 kW**.

When comparing Chinese EV DC charging current limits, find the lowest limit under the expected voltage and conditions. A current rating on the adapter's label doesn't prove the system will enforce it. Neither hypothetical figure above gives you a session average. The [UK Department for Transport's charging-power explanation](https://www.gov.uk/government/publications/electric-vehicle-charging-device-statistics-information/electric-vehicle-charging-infrastructure-statistics-frequently-asked-questions) names vehicle and battery-management limits, load management and available grid power as reasons for lower delivered power. For a fixed-length route stop, compare what the pairing can deliver over that stop, not its best moment.

## What goes in the charging spec before you order?

One spec should name the car, the AC and DC setups, the equipment and its limits, and who will answer each outstanding question. That way you can compare a supplier's alternative without starting over. Choose the version when the supported setups meet the needs of your sites and you have a plan to verify them. If AC is the only mode you've verified, put DC down as open; don't order on the assumption that you'll find a fast-charging adapter later if the route depends on it.

For a used EV, the charging setup won't tell you the health of the battery. Our [used EV battery report guide](https://keeyakauto.com/export-services/buying-guide/used-ev-battery-report/) covers what to request for that part of the purchase. A demonstration also has limits. [CharIN's interoperability testing events](https://www.charin.global/events/global-testivals/) bring together vehicles, charging equipment and controllers to check how specific implementations work together. For your order, name the car, station and conditions covered by a trial, and don't present a passed session as formal conformity or approval for every site.

Keep an acceptance record naming the VIN and trim, station operator and model, adapter model and firmware where used, date, starting state of charge, duration, energy delivered, limits and faults. For a batch, agree which exact version will be tested before accepting the rest and list every untested pairing. Confirm who supports the equipment at destination and how any proposed modification affects warranty or approval. Our [local repair and software support guide](/export-services/buying-guide/car-warranty-and-after-sales/) helps you specify that support.

If you'd like us to look at Chinese EV charging compatibility for your order, send the spec, model and quantity through our [sourcing and inspection service](https://keeyakauto.com/export-services/sourcing-inspection/). We can discuss which documents or checks we can arrange. The same list will help your equipment provider answer the station and adapter questions before you commit to a version.

## Frequently Asked Questions

### Can inlet photographs prove a Chinese EV is compatible?

No. Photos tied to the VIN let you identify the fitted connection. You still need the matching manufacturer's specs to know what voltage, current and communication the car supports. If a label is unreadable or the port isn't clearly identified, get a new picture from the inspection rather than using an image of another car with the same model name.

### Does an export brochure apply to the China-market car I am buying?

Only if it describes the version you're buying. The market version, model year, trim and battery need to match before you use the brochure's charging figures. Where the specs differ, the seller should show which document applies to the allocated VIN. If they can't, price or assess the China-market car on its own spec, not on the export brochure.

### Which adapter direction does a GB/T car need at a CCS2 station?

The adapter has to go from the station's CCS2 DC connector to the car's GB/T DC inlet. A product sold for the reverse direction isn't a substitute. The device manual should show the intended direction, protocols and electrical limits. You also need the provider to support the named vehicle and station together and the station operator to accept that use.

### Will a Type 2-to-GB/T AC cable increase charging speed?

Not on its own. A suitable cable connects the equipment, but it won't raise the onboard charger's limit or give the site more power. You still have to match current, voltage, phases and charging controls across the installation, EVSE, cable and car. If the car tops out at 6.6 kW on that supply, a higher-rated lead doesn't change that limit.

### What should happen after an adapter firmware change?

Review the changed pairing before you put it back into service. The provider needs the old and new firmware versions, the car and station details and the session logs, including any failures. It should say which combinations need a supervised retest and what that test needs to show. Keep the old report; it covers the version you tested, not the one you just installed.
