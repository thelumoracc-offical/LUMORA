import SmartLink from '../components/SmartLink';
import { aboutValues, brandFeatures } from '../data/features';
import ScrollReveal from '../components/ScrollReveal';
import RevealText from '../components/Animation/RevealText';
import craftsmanshipImg from '../assets/1.jpg';

const About = () => {
  return (
    <>
      <div data-nav-bg-gradient="#14100D,#1C1612,#14100D">
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-lumora-dark via-lumora-dark-surface/50 to-transparent opacity-80" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <span className="label-dark">About Lumora</span>
            <h1 className="heading-xl mt-6 max-w-3xl mx-auto text-balance">
              <RevealText type="words">Where Craftsmanship Meets</RevealText>{' '}
              <span className="italic text-lumora-gold">
                <RevealText type="words" delay={0.3}>Illumination</RevealText>
              </span>
            </h1>
            <p className="text-body-dark text-lg mt-6 max-w-2xl mx-auto">
              Born from a passion for natural materials and timeless design, Lumora creates handcrafted wooden lamps that transform ordinary spaces into sanctuaries of warm, ambient light.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            <ScrollReveal direction="left">
              <div className="overflow-hidden rounded-3xl">
                <img
                  src={craftsmanshipImg}
                  alt="Craftsmanship"
                  className="rounded-3xl shadow-hero w-full aspect-[4/3] object-cover depth-image"
                  data-cursor="product"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <h2 className="heading-lg">
                <RevealText type="words">Our Philosophy</RevealText>
              </h2>
              <p className="text-body-dark mt-6">
                We believe that the objects we surround ourselves with should inspire calm, beauty, and connection to nature. Every Lumora lamp is a testament to this belief — meticulously crafted by artisans who pour their expertise into each curve and grain.
              </p>
              <p className="text-body-dark mt-4">
                From sustainably sourced walnut and oak to energy-efficient LED lighting, we never compromise on quality. Our Scandinavian-inspired designs blend seamlessly with any interior, creating spaces that feel both luxurious and welcoming.
              </p>
              <SmartLink to="/shop" className="btn-primary mt-8 inline-flex magnetic-btn" data-cursor="interactive">Explore Collection</SmartLink>
            </ScrollReveal>
          </div>

          <ScrollReveal className="text-center mb-12" direction="scale">
            <h2 className="heading-lg">
              <RevealText type="words">What We Stand For</RevealText>
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 mb-20 items-stretch">
            {aboutValues.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1} direction="depth" className="h-full">
                <div className="card-dark overflow-hidden group h-full flex flex-col" data-cursor="product">
                  <div className="aspect-[16/9] overflow-hidden flex-shrink-0 bg-lumora-dark-surface">
                    <img
                      src={value.image}
                      alt={value.title}
                      loading="lazy"
                      className="w-full h-full object-cover depth-image group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8 flex-1">
                    <h3 className="font-serif text-xl text-lumora-cream mb-3">{value.title}</h3>
                    <p className="text-body-dark text-sm">{value.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="text-center mb-12" direction="scale">
            <span className="label-dark">Our Promise</span>
            <h2 className="heading-lg mt-4">
              <RevealText type="words">Why Choose Lumora</RevealText>
            </h2>
            <p className="text-body-dark mt-4 max-w-2xl mx-auto">
              Every detail — from the wood we select to the light we design — is chosen to bring lasting warmth into your home.
            </p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brandFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <ScrollReveal key={feature.id} delay={i * 0.08} direction="up">
                  <div className="card-dark p-6 text-center group" data-cursor="product">
                    <div className="w-14 h-14 mx-auto rounded-2xl border border-lumora-cream/10 flex items-center justify-center mb-5 group-hover:border-lumora-gold/30 group-hover:shadow-glow-warm transition-all duration-500">
                      <Icon className="w-6 h-6 text-lumora-gold" />
                    </div>
                    <h3 className="font-serif text-lg text-lumora-cream">{feature.title}</h3>
                    <p className="text-body-dark text-sm mt-2">{feature.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default About;
