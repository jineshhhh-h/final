import { useRef } from "react";
import { MapPin } from "lucide-react";
import coupleLake from "@/assets/couple-lake.webp";
import coupleGarden from "@/assets/couple-garden.webp";
import coupleBalcony from "@/assets/couple-balcony.webp";
import divider from "@/assets/divider.webp";
import frame from "@/assets/frame.webp";
import horse from "@/assets/horse.webp";
import kalash from "@/assets/kalash.webp";
import hands from "@/assets/hands.webp";
import thali from "@/assets/thali.webp";
import garland from "@/assets/garland.webp";
import lake from "@/assets/lake.webp";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { wedding } from "@/lib/wedding";

export function Divider() {
  return (
    <div className="divider" data-reveal="bloom">
      <img src={divider} alt="" width={1500} height={155} />
    </div>
  );
}

export function Blessing() {
  return (
    <section className="relative z-10 -mt-[42svh] px-6 pb-14 text-center md:pb-20">
      <div lang="sa" className="font-shloka text-maroon">
        <p className="text-[1.32rem] leading-relaxed md:text-3xl md:leading-relaxed" data-reveal>
          {wedding.shloka.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <ul className="invocations" data-reveal>
          {wedding.invocations.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <Divider />
      <p className="invite-text" data-reveal>
        With folded hands and full hearts, <strong>Shri Rajesh Mulchand Lalan</strong> and family
        ask you to come and bless Yash and Maansi as they begin their life together.
      </p>
    </section>
  );
}

export function Couple() {
  return (
    <section className="couple" aria-labelledby="couple-title">
      <div className="jharokha couple-main" data-reveal="window">
        <div className="jharokha-in">
          <img
            src={coupleLake}
            alt="Maansi and Yash hand in hand on lakeside steps"
            loading="lazy"
          />
          <div className="couple-words">
            <p>Introducing</p>
            <h2 id="couple-title">Yash &amp; Maansi</h2>
          </div>
        </div>
      </div>
      <div className="jharokha couple-left" data-reveal="window">
        <div className="jharokha-in">
          <img
            src={coupleGarden}
            alt="Maansi and Yash smiling at each other in a garden"
            loading="lazy"
          />
        </div>
      </div>
      <div className="jharokha couple-right" data-reveal="window">
        <div className="jharokha-in">
          <img
            src={coupleBalcony}
            alt="Yash with his arm around Maansi on a balcony"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export function Families() {
  return (
    <section className="families" aria-label="The families">
      {wedding.couple.map((person, i) => (
        <article key={person.name} className="family-card">
          <img src={frame} alt="" loading="lazy" className="absolute inset-0 size-full" />
          <div className="family-words">
            <p className="text-xl italic text-ink-soft">Chi.</p>
            <h2 className="family-name">{person.name}</h2>
            <p className="text-ink-soft">{person.study}</p>
            <div className="family-rule" aria-hidden="true" />
            <p className="family-label">{person.child}</p>
            <p className="family-parents">
              {person.parents.map((p) => (
                <span key={p} className="block">
                  {p}
                </span>
              ))}
            </p>
            <p className="family-label mt-[5cqw]">{person.grandchild}</p>
            <p className="family-elders">{person.grandparent}</p>
            <p className="mt-1 italic text-ink-soft">of {person.village}</p>
          </div>
          {i === 0 && (
            <span className="family-weds" aria-hidden="true">
              weds
            </span>
          )}
        </article>
      ))}
    </section>
  );
}

const moments = [
  {
    time: "2:45",
    gu: "જાનનું પ્રસ્થાન",
    en: "The Jaan sets out",
    art: horse,
    alt: "Decorated white wedding horse with a royal parasol",
  },
  {
    time: "3:45",
    gu: "જાનનું સ્વાગત",
    en: "The Jaan is welcomed",
    art: kalash,
    alt: "Brass kalash and puja thali with a lit diya",
  },
  {
    time: "4:45",
    gu: "હસ્ત મેળાપ",
    en: "Hast Melap",
    art: hands,
    alt: "Bride and groom's hands joined with a flower garland",
    fill: true,
  },
  {
    time: "5:30",
    until: "to 9:30",
    gu: "સ્વરૂચી ભોજન",
    en: "Dinner, with Chovihar arrangement",
    art: thali,
    alt: "Gujarati vegetarian thali on a banana leaf",
  },
];

export function Schedule() {
  const ref = useRef<HTMLOListElement>(null);
  useScrollProgress(ref, "through");
  return (
    <section className="px-4 pt-16 pb-6 md:pt-20" aria-labelledby="day-title">
      <h2 id="day-title" className="heading text-center text-maroon" data-reveal>
        How the day unfolds
      </h2>
      <ol ref={ref} className="moments">
        <li
          aria-hidden="true"
          className="moments-garland"
          style={{ backgroundImage: `url(${garland})` }}
        />
        {moments.map((m) => (
          <li key={m.time} className="moment">
            <div className="jharokha" data-reveal="window">
              <div className="jharokha-in" data-fill={m.fill ?? false}>
                <img src={m.art} alt={m.alt} loading="lazy" />
              </div>
            </div>
            <div className="moment-words" data-reveal>
              <p className="moment-time">
                {m.time}
                <small>PM</small>
              </p>
              {m.until && (
                <p className="-mt-1 mb-2 font-display text-xl text-maroon">{m.until} PM</p>
              )}
              <h3 lang="gu" className="font-gujarati text-[1.35rem] leading-snug md:text-3xl">
                {m.gu}
              </h3>
              <p className="mt-1 text-lg leading-snug text-ink-soft italic md:text-xl">{m.en}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Venue() {
  const { venue } = wedding;
  return (
    <section className="px-6 pt-4 pb-16 text-center md:pb-20" aria-labelledby="venue-title">
      <Divider />
      <p className="text-xl text-ink-soft italic" data-reveal>
        All of it, under one roof
      </p>
      <h2 id="venue-title" className="venue-name" data-reveal>
        {venue.name}
      </h2>
      <address
        className="mt-5 text-xl leading-relaxed font-bold not-italic md:text-2xl"
        data-reveal
      >
        {venue.lines.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </address>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-5">
        <a className="seal-button" href={venue.maps} target="_blank" rel="noreferrer">
          <MapPin aria-hidden="true" />
          Show me the way
        </a>
      </div>
      <p className="mt-6 text-xl font-bold">Valet parking available</p>
    </section>
  );
}

export function Hosts() {
  return (
    <section className="maroon px-5 py-16 md:py-20" aria-labelledby="hosts-title">
      <h2 id="hosts-title" className="heading text-center">
        Eager to welcome you
      </h2>
      <ul className="hosts">
        {wedding.hosts.map((h) => (
          <li key={h.name} data-reveal>
            <span className="font-display text-[1.6rem] leading-tight md:text-4xl">
              <small className="mr-1.5 font-text text-base italic text-gold-pale">A.Sou.</small>
              {h.name}
            </span>
            {h.relation && (
              <span className="text-lg text-gold-pale italic">
                {h.relation}, {h.place}
              </span>
            )}
          </li>
        ))}
      </ul>
      <div className="notes">
        <figure className="note" data-reveal="note">
          <blockquote lang="gu">અમારા ભાઈના લગ્નમાં જરૂર જરૂર આવજો!</blockquote>
          <p>Our brother is getting married. You have to come!</p>
          <figcaption>Ashish, Priyal &amp; Divyansh</figcaption>
        </figure>
        <figure className="note" data-reveal="note">
          <blockquote lang="gu">મારા મામાના લગ્નમાં જરૂર આવજો!</blockquote>
          <p>It’s my mama’s wedding. See you there!</p>
          <figcaption>Prayan</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Closing() {
  const share = () => {
    const text = `Wedding of Maansi and Yash · Tuesday, 2 February 2027 · Dadar, Mumbai\n${window.location.origin}/`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };
  return (
    <section className="closing">
      <div className="relative z-10 px-6 pt-16 text-center md:pt-20">
        <p
          lang="gu"
          className="font-gujarati text-[1.7rem] leading-snug text-maroon md:text-5xl"
          data-reveal
        >
          સ્વીકાર માત્ર આશીર્વાદ
        </p>
        <p className="mt-3 text-2xl font-bold" data-reveal>
          Blessings only
        </p>
        <Divider />
        <p className="text-lg text-ink-soft italic">Affectionately,</p>
        <div className="mx-auto mt-3 grid max-w-3xl gap-4 text-xl leading-snug md:grid-cols-2 md:text-2xl">
          <p>
            Matrushri Nirmalaben Mulchand Ravji Lalan
            <em className="block text-lg text-ink-soft">Koday</em>
          </p>
          <p>
            Matrushri Bhanbai Dungarshi Kanji Gala
            <em className="block text-lg text-ink-soft">Bidada</em>
          </p>
        </div>
        <p className="mt-5 text-xl">and the Lalan &amp; Gala families</p>
        <p lang="gu" className="mt-8 font-gujarati text-4xl text-maroon md:text-6xl" data-reveal>
          જય જિનેન્દ્ર
        </p>
        <button type="button" className="seal-button mt-10" onClick={share}>
          Send to family on WhatsApp
        </button>
      </div>
      <img src={lake} alt="" loading="lazy" className="closing-lake" />
    </section>
  );
}
