import SmartLink from '../components/SmartLink';
import ScrollReveal from '../components/ScrollReveal';
import RevealText from '../components/Animation/RevealText';
import { returnPolicy } from '../data/legalContent';
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from '../data/contactInfo';

const ReturnPolicy = () => {
  return (
    <div data-nav-bg-gradient="#14100D,#1C1612,#14100D" className="bg-lumora-dark min-h-screen">
      <section className="pt-28 sm:pt-32 pb-10 sm:pb-12">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 md:px-10 text-center">
          <ScrollReveal>
            <span className="label-dark">Customer Care</span>
            <h1 className="heading-xl mt-4 sm:mt-6 text-balance">
              <RevealText type="words">{returnPolicy.title}</RevealText>
            </h1>
            <p className="text-xs sm:text-sm text-lumora-muted mt-4 tracking-wide">
              Last updated {returnPolicy.updated}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 md:px-10">
          <ScrollReveal>
            <div className="card-dark p-6 sm:p-8 md:p-10 space-y-8 sm:space-y-10">
              <p className="text-body-dark text-sm sm:text-base leading-relaxed">
                {returnPolicy.intro}
              </p>

              {returnPolicy.sections.map((section) => (
                <article key={section.heading} className="space-y-3 sm:space-y-4">
                  <h2 className="font-serif text-lg sm:text-xl text-lumora-cream">
                    {section.heading}
                  </h2>
                  {section.body && (
                    <p className="text-body-dark text-sm sm:text-base leading-relaxed">
                      {section.body}
                    </p>
                  )}
                  {section.bullets?.length > 0 && (
                    <ul className="space-y-2 sm:space-y-2.5 pl-1">
                      {section.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-body-dark text-sm sm:text-base leading-relaxed"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lumora-gold"
                            aria-hidden
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}

              <div className="pt-4 border-t border-lumora-cream/10">
                <p className="text-body-dark text-sm sm:text-base leading-relaxed">
                  Need help with a return?{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-lumora-gold hover:underline break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>{' '}
                  or{' '}
                  <a
                    href={`tel:${CONTACT_PHONE_DISPLAY.replace(/\s/g, '')}`}
                    className="text-lumora-gold hover:underline"
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                  .
                </p>
                <SmartLink
                  to="/contact"
                  className="btn-secondary inline-flex mt-6 magnetic-btn"
                  data-cursor="interactive"
                >
                  Contact Us
                </SmartLink>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default ReturnPolicy;
