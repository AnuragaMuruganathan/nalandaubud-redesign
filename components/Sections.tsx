import Pic from "./Pic";
import { Arrow } from "./Icons";
import { contact, events, included, nearby, onRequest, reasons, stats } from "@/lib/content";

/** Desktop content height: screen − header − top and bottom padding. */
const H = "(89vh - 72px)";

export function About() {
  return (
    <section id="about" className="frame about on-ink" aria-labelledby="about-h">
      <div className="wrap">
        <div className="about__photos" data-reveal-group>
          <div className="cell">
            <Pic name="shala-wide" alt="Open-air shala with wooden floor and jungle view" box={{ dw: "44vw", dh: `calc(${H} * 0.42)`, mw: "100vw", mh: "200px" }} position="50% 60%" />
          </div>
          <div className="cell">
            <Pic name="mat-flower" alt="Blanket and flower offering laid on a yoga mat" box={{ dw: "44vw", dh: `calc(${H} * 0.58)`, mw: "100vw", mh: "260px" }} position="40% 60%" />
          </div>
        </div>
        <div className="panel about__text" data-reveal-group>
          <h2 id="about-h">
            <span className="ln">Nālandā,</span>
            <span className="ln">giver of</span>
            <span className="ln">
              <em>knowledge</em>
            </span>
          </h2>
          <p className="lead">
            Named after the ancient monastic university of Magadha, Nālandā is the sister school of Intuitive Flow, founded in Ubud by Linda
            Madani in 2008.
          </p>
          <ul className="stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong data-count={s.value}>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
          <div className="founder">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/symbol.png" alt="" width={57} height={56} />
            <div>
              <strong>Linda Madani</strong>
              <span>
                Founder of Nālandā &amp;{" "}
                <a className="textlink" href={contact.intuitiveFlow} target="_blank" rel="noopener noreferrer">
                  Intuitive Flow
                </a>
                , Ubud
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section id="why" className="frame why" aria-labelledby="why-h">
      <div className="wrap">
        <div className="cell why__img" data-reveal>
          <Pic name="garden-shala" alt="The shala raised above the temple garden" box={{ dw: "26vw", dh: `calc${H}`, mw: "100vw", mh: "300px" }} position="36% 50%" />
        </div>
        <div className="panel why__text" data-reveal-group>
          <h2 id="why-h">
            <span className="ln">Why host at</span>
            <span className="ln">
              <em translate="no">Nālandā</em>
            </span>
          </h2>
          <p className="lead">A sacred, sattvic space in the heart of Ubud, with a team that cares for your group.</p>
          <ul className="reasons">
            {reasons.map((r) => (
              <li key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
            <li className="reasons__cta">
              <a href="#contact" className="btn">
                Plan your retreat <Arrow />
              </a>
            </li>
          </ul>
        </div>
        <div className="why__side" data-reveal-group>
          <div className="cell">
            <Pic name="garden-above" alt="Garden and shala seen from above" box={{ dw: "15vw", dh: `calc(${H} / 2)`, mw: "50vw", mh: "200px" }} />
          </div>
          <div className="cell">
            <Pic name="drop-in" alt="Mats, blocks and bolsters ready for practice" box={{ dw: "15vw", dh: `calc(${H} / 2)`, mw: "50vw", mh: "200px" }} position="50% 70%" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Events() {
  return (
    <section id="events" className="frame events" aria-labelledby="events-h">
      <div className="wrap">
        <div className="panel events__main" data-reveal-group>
          <h2 id="events-h">
            <span className="ln">What you</span>
            <span className="ln">
              <em>can host</em>
            </span>
          </h2>
          <p className="lead">For facilitators who resonate with yoga, spiritual growth and authentic teaching.</p>
          <ul className="hostlist">
            {events.map((e) => (
              <li key={e.title}>
                <strong>{e.title}</strong>
                <span>{e.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="events__side" data-reveal-group>
          <div className="cell events__img">
            <Pic name="garden-wide" alt="The shala raised above the garden" box={{ dw: "43vw", dh: `calc(${H} * 0.62)`, mw: "100vw", mh: "240px" }} position="60% 50%" />
          </div>
          <div className="box">
            <h3>Included</h3>
            <ul>
              {included.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="box">
            <h3>On request</h3>
            <ul>
              {onRequest.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const FAN = [
  { name: "shala-interior", alt: "Shala interior set for a class" },
  { name: "class", alt: "A class resting in savasana" },
  { name: "shala-mats", alt: "Mats and bolsters laid out in the shala" },
] as const;

export function Sattvic() {
  return (
    <section id="sattvic" className="frame band on-ink" aria-labelledby="band-h">
      <div className="band__words" aria-hidden="true">
        <span data-drift="-1">Serene</span>
        <span data-drift="1">Sacred</span>
        <span data-drift="-1">Sattvic</span>
      </div>
      <div className="wrap">
        <div className="band__text" data-reveal-group>
          <h2 id="band-h">
            <span className="ln">A sattvic</span>
            <span className="ln">space</span>
          </h2>
          <p className="lead">Serene melodies only, no electronic beats, techno, pop or rock. Gentle pranayama over loud releases.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="band__orn" src="/img/ornament.png" alt="" width={359} height={85} loading="lazy" />
          <div className="btns">
            <a href="#contact" className="btn btn--cream">
              Book the shala <Arrow />
            </a>
          </div>
        </div>
        <div className="fan" data-fan>
          {FAN.map((f) => (
            <div className="fan__card" key={f.name}>
              <Pic name={f.name} alt={f.alt} box={{ dw: "22vw", dh: "30vh", mw: "56vw", mh: "170px" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section id="location" className="frame loc" aria-labelledby="loc-h">
      <div className="wrap">
        <div className="panel loc__text" data-reveal-group>
          <h2 id="loc-h">
            <span className="ln">Find us in</span>
            <span className="ln">
              <em>Penestanan</em>
            </span>
          </h2>
          <p className="lead">A calm corner of Penestanan Kelod, reached across Melati Cottages or Bubu Warung. Parking is 150 m away.</p>
          <ul className="near">
            {nearby.map((n) => (
              <li key={n.place}>
                <span>
                  <strong>{n.place}</strong>
                  <small>{n.note}</small>
                </span>
                <em>{n.time}</em>
              </li>
            ))}
          </ul>
          <div className="btns">
            <a href={contact.maps} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              Open in Google Maps <Arrow />
            </a>
          </div>
        </div>
        <div className="loc__map" data-reveal>
          <iframe src={contact.mapEmbed} title="Map showing Nālandā Ubud in Penestanan" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="frame frame--last contact on-ink" aria-labelledby="contact-h">
      <div className="wrap">
        <div className="panel contact__text" data-reveal-group>
          <h2 id="contact-h">
            <span className="ln">Your journey</span>
            <span className="ln">begins at</span>
            <span className="ln">
              <em translate="no">Nālandā</em>
            </span>
          </h2>
          <p className="lead">Share your intention, group size and dates. We will check the space fits your vision.</p>
          <div className="btns">
            <a href={`mailto:${contact.email}?subject=Venue%20rental%20enquiry`} className="btn">
              Send an enquiry <Arrow />
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--light">
              WhatsApp us
            </a>
          </div>
          <div className="cgrid">
            <a href={`mailto:${contact.email}`}>
              <strong>Email</strong>
              <span>{contact.email}</span>
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
              <strong>WhatsApp</strong>
              <span>{contact.phone}</span>
            </a>
            <div>
              <strong>Hours</strong>
              <span>Mon–Sat 06:30–18:00, Sun to 13:00</span>
            </div>
            <div>
              <strong>Address</strong>
              <span>Penestanan Kelod, Ubud, Bali</span>
            </div>
          </div>
        </div>
        <div className="contact__photos" data-reveal-group>
          <div className="cell">
            <Pic name="garden-house" alt="Garden path and stone lanterns at Nālandā Ubud" box={{ dw: "21vw", dh: "calc(89vh - 230px)", mw: "50vw", mh: "300px" }} position="40% 60%" />
          </div>
          <div className="cell">
            <Pic name="mat-marigold" alt="Folded blanket and marigold on a mat" box={{ dw: "21vw", dh: "calc(89vh - 230px)", mw: "50vw", mh: "300px" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
