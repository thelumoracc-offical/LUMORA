import { Link } from 'react-router-dom';

import ScrollReveal from '../ScrollReveal';

import RevealText from '../Animation/RevealText';



const ABOUT_IMAGE =

  'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=960&q=85&auto=format&fit=crop';



const AboutBrandSection = () => {

  return (

    <section className="section-padding section-dark">

      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <ScrollReveal direction="left" className="order-2 lg:order-1">

            <div className="relative overflow-hidden rounded-3xl group" data-cursor="product">

              <img

                src={ABOUT_IMAGE}

                alt="Handcrafted wooden lamp with warm ambient glow in a curated living space"

                loading="lazy"

                className="w-full aspect-[4/5] sm:aspect-[5/6] object-cover depth-image group-hover:scale-[1.03] transition-transform duration-700"

              />

              <div className="absolute inset-0 bg-gradient-to-t from-lumora-dark/50 via-transparent to-transparent pointer-events-none" />

            </div>

          </ScrollReveal>



          <ScrollReveal direction="right" className="order-1 lg:order-2 text-center lg:text-left">

            <span className="label-dark">About Lumora</span>

            <h2 className="heading-dark mt-4 leading-snug">
              <span className="block">
                <RevealText type="words">Where Craft Meets</RevealText>
              </span>
              <span className="block italic text-lumora-gold mt-2">
                <RevealText type="words" delay={0.2}>Everyday Living</RevealText>
              </span>
            </h2>



            <p className="text-body-dark mt-6 leading-relaxed">

              Lumora is a home décor studio built on patience, natural materials, and design that

              feels calm the moment you switch the light on. We make in small batches — shaping each

              piece by hand so no two grains, tones, or finishes are ever quite the same.

            </p>



            <p className="text-body-dark mt-4 leading-relaxed">

              Our launch collection centres on two lamps: a solid wooden lamp with warm, grounded

              character, and the Moon — a complete circle of soft light enclosed within smooth,

              rounded edges. One speaks to timeless timber; the other to quiet, sculptural glow.

              Both are made to sit beautifully on a bedside table, shelf, or reading nook.

            </p>



            <p className="text-body-dark mt-4 leading-relaxed">

              Lighting is where we begin, not where we stop. Over time, Lumora will grow into a

              wider edit of curated home décor — objects chosen with the same eye for material,

              proportion, and the kind of warmth that makes a room feel truly lived in.

            </p>



            <div className="flex flex-wrap gap-3 mt-8 justify-center lg:justify-start">

              {['Handcrafted', 'Natural wood', 'Small-batch production'].map((tag) => (

                <span

                  key={tag}

                  className="px-4 py-1.5 rounded-full text-[11px] tracking-[0.2em] uppercase border border-lumora-cream/15 text-lumora-muted"

                >

                  {tag}

                </span>

              ))}

            </div>



            <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">

              <Link to="/shop" className="btn-primary magnetic-btn" data-cursor="interactive">

                View Collection

              </Link>

              <Link

                to="/about"

                className="btn-secondary magnetic-btn"

                data-cursor="interactive"

              >

                Our Story

              </Link>

            </div>

          </ScrollReveal>

        </div>

      </div>

    </section>

  );

};



export default AboutBrandSection;

