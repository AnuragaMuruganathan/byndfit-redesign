import Pic from "./Pic";
import SplitHeading from "./SplitHeading";
import ContactForm from "./ContactForm";
import { ADDRESS_LINES, INSTAGRAM_URL, MAPS_EMBED, MAPS_URL, WHATSAPP_DISPLAY, wa } from "@/lib/content";

export default function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="frame frame-last">
      <div className="seam-grid lg:grid-cols-12">
        <div className="tile tile-pad flex flex-col gap-5 lg:order-3 lg:col-span-5" data-reveal>
          <SplitHeading id="visit-title" lines={[<>Visit <span key="b" className="text-lime" translate="no">BYND</span></>]} />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-[16px] leading-snug">
            <div className="col-span-2">
              <dt className="text-[14px] font-semibold text-lime">Address</dt>
              <dd className="mt-1">
                {ADDRESS_LINES[0]}, {ADDRESS_LINES[1]}
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-7 w-fit items-center gap-1 font-semibold text-lime hover:text-ink pointer-coarse:min-h-11">
                  Directions <span aria-hidden>→</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[14px] font-semibold text-lime">Open daily</dt>
              <dd className="mt-1">6:00 am – 7:30 pm</dd>
            </div>
            <div>
              <dt className="text-[14px] font-semibold text-lime">Contact</dt>
              <dd className="mt-1">
                <a href={wa("Hi BYND!")} target="_blank" rel="noopener noreferrer" className="flex min-h-6 w-fit items-center hover:text-lime pointer-coarse:min-h-11">{WHATSAPP_DISPLAY}</a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-6 w-fit items-center hover:text-lime pointer-coarse:min-h-11">@bynd.bali</a>
              </dd>
            </div>
          </dl>
          <div className="flex min-h-0 flex-1 flex-col">
            <ContactForm />
          </div>
        </div>

        <div className="tile aspect-[4/3] lg:order-1 lg:col-span-4 lg:aspect-auto" data-reveal>
          <iframe
            src={MAPS_EMBED}
            title="Map to BYND Fitness Club Bali, Canggu"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
            style={{ filter: "grayscale(1) invert(0.92) contrast(0.9)" }}
          />
        </div>

        <div className="tile hidden aspect-[4/3] sm:block lg:order-2 lg:col-span-3 lg:aspect-auto" data-reveal data-zoom>
          <Pic name="visit-wall" alt="BYND mural and bean bags on the turf by the rice fields" sizes="(min-width:1024px) 85vw, 100vw" style={{ objectPosition: "0% 50%" }} />
        </div>
      </div>
    </section>
  );
}
