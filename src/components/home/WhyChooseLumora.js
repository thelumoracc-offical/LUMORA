import { brandFeatures } from '../../data/features';
import ScrollReveal from '../ScrollReveal';
import RevealText from '../Animation/RevealText';

const WhyChooseLumora = () => {
  return (
    <section className="section-padding section-dark border-t border-lumora-cream/5">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="label-dark">Why Lumora</span>
          <h2 className="heading-dark mt-4">
            <RevealText type="words">The Lumora Difference</RevealText>
          </h2>
          <p className="text-body-dark mt-4">
            Every detail reflects our commitment to quality, sustainability, and timeless design.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {brandFeatures.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.id} delay={i * 0.08} direction="up">
                <div className="card-dark p-8 text-center group" data-cursor="product">
                  <div className="w-14 h-14 mx-auto rounded-2xl border border-lumora-cream/10 flex items-center justify-center mb-5 group-hover:border-lumora-gold/30 group-hover:shadow-glow-warm transition-all duration-500">
                    <Icon className="w-6 h-6 text-lumora-gold" />
                  </div>
                  <h3 className="font-serif text-lg text-lumora-cream mb-2">{feature.title}</h3>
                  <p className="text-body-dark text-sm">{feature.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseLumora;
