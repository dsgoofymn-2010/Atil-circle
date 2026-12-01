import { contact, site, ui } from "../content";
import { ArrowUpRight } from "./Icons";
import { Editable } from "./Editable";
import { MapEmbed } from "./MapEmbed";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Contact() {
  const phoneHref = contact.phoneHref.trim();
  const instagramUrl = contact.instagramUrl.trim();

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="shell contact__grid">
        <div className="contact__copy">
          <Reveal>
            <SectionLabel>{contact.label}</SectionLabel>
          </Reveal>

          <Reveal delay={60}>
            <h2 id="contact-title" className="contact__title">
              {contact.headline}
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="contact__intro">{contact.intro}</p>
          </Reveal>

          <Reveal delay={170}>
            <p className="contact__name">{site.name}</p>
          </Reveal>

          <Reveal delay={210}>
            <dl className="contact__details">
              <div className="contact__row">
                <dt>{contact.addressLabel}</dt>
                <dd>
                  {contact.address.map((line) => (
                    <span className="contact__line" key={line}>
                      <Editable value={line} />
                    </span>
                  ))}
                </dd>
              </div>

              <div className="contact__row">
                <dt>{contact.phoneLabel}</dt>
                <dd>
                  {phoneHref ? (
                    <a className="contact__link" href={phoneHref}>
                      {contact.phone}
                    </a>
                  ) : (
                    <Editable value={contact.phone} />
                  )}
                </dd>
              </div>

              <div className="contact__row">
                <dt>{contact.hoursLabel}</dt>
                <dd>
                  <Editable value={contact.hours} />
                </dd>
              </div>

              <div className="contact__row">
                <dt>{contact.instagramLabel}</dt>
                <dd>
                  {instagramUrl ? (
                    <a
                      className="contact__link"
                      href={instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {contact.instagramHandle}
                      <ArrowUpRight />
                      <span className="visually-hidden">
                        {" "}
                        Opens Instagram in a new tab.
                      </span>
                    </a>
                  ) : (
                    <Editable value={contact.instagramHandle} />
                  )}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={260}>
            <a
              className="button contact__directions"
              href={contact.directionsUrl}
              target="_blank"
              rel="noreferrer"
            >
              {contact.directionsLabel}
              <ArrowUpRight />
              <span className="visually-hidden">
                {" "}
                {ui.directionsExternal}
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal className="contact__map" delay={120}>
          <MapEmbed
            directionsUrl={contact.directionsUrl}
            directionsExternal={ui.directionsExternal}
          />
        </Reveal>
      </div>
    </section>
  );
}
