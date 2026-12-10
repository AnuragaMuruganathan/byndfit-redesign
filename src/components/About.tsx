/* eslint-disable @next/next/no-img-element -- tiny crown mark */
import Pic from "./Pic";
import SplitHeading from "./SplitHeading";
import { ADDRESS_LINES } from "@/lib/content";

const OFFER = ["Daily group classes", "All-day open gym", "25m lap pool", "Recovery area", "Personal training"];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="frame">
      <div className="seam-grid grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
        {/* Statement + rings photo */}
        <div className="seam-grid col-span-2 min-h-0 lg:col-span-5 lg:row-span-2" style={{ gridTemplateRows: "auto minmax(140px, 1fr)" }}>
          <div className="tile tile-pad flex flex-col gap-[clamp(18px,3.2vh,34px)]" data-reveal>
            <SplitHeading
              id="about-title"
              lines={["We are now", <span key="o" className="text-lime">open!</span>]}
              className="display text-[clamp(44px,min(5.6vw,10.5vh),100px)]"
            />
            <div className="space-y-5">
              <p className="lead !text-ink">
                A functional fitness gym in the heart of Canggu, with rice field views and a cooling Bali breeze.
              </p>
              <p className="lead">
                Built from sustainable bamboo and fully kitted with Rogue equipment and erg conditioning machines.
              </p>
              <ul className="flex flex-wrap gap-[var(--seam)]">
                {OFFER.map((o) => (
                  <li key={o} className="chip">{o}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="tile h-[240px] lg:h-auto" data-reveal data-zoom>
            <Pic name="about-rings" alt="Gymnastic rings hanging from the rig under the bamboo roof" sizes="(min-width:1024px) 42vw, 100vw" style={{ objectPosition: "50% 45%" }} />
          </div>
        </div>

        {/* Team in front of the BYND wall */}
        <div className="tile col-span-2 aspect-[16/10] lg:col-span-7 lg:aspect-auto" data-reveal data-zoom>
          <Pic name="about-team" alt="BYND coaches and members in front of the BYND sign" sizes="(min-width:1024px) 58vw, 100vw" style={{ objectPosition: "50% 45%" }} />
        </div>

        <div className="tile col-span-1 aspect-square lg:col-span-3 lg:aspect-auto" data-reveal data-zoom>
          <Pic name="about-bikes" alt="Air bikes on the turf facing the rice fields" sizes="(min-width:1024px) 50vw, 80vw" />
        </div>
        <div className="tile col-span-1 aspect-square lg:col-span-2 lg:aspect-auto" data-reveal data-zoom>
          <Pic name="about-wall" alt="Lap pool and the BYND mural under the bamboo roof" sizes="(min-width:1024px) 17vw, 50vw" style={{ objectPosition: "50% 70%" }} />
        </div>

        {/* Hours */}
        <div className="tile tile-pad col-span-2 flex flex-col justify-between gap-5 !bg-lime text-black lg:col-span-2" data-reveal>
          <div className="flex items-start justify-between gap-3">
            <p className="display text-[clamp(26px,2.2vw,36px)]">Open daily</p>
            <img src="/img/crown.png" alt="" width={48} height={16} className="mt-1 h-4 w-auto brightness-0" />
          </div>
          <p className="display text-[clamp(24px,min(2.1vw,4vh),34px)] !leading-[1.02]" style={{ fontStretch: "100%" }}>
            6:00 am –
            <br />
            7:30 pm
          </p>
          <p className="text-[15px] font-medium leading-snug">
            {ADDRESS_LINES[0]}
            <br />
            See you @BYND
          </p>
        </div>
      </div>
    </section>
  );
}
