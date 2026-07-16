import { FaLeaf, FaSeedling, FaHammer, FaLightbulb } from 'react-icons/fa';
import { heroFeatures } from '../../data/heroFeatures';

const iconMap = {
  leaf: FaLeaf,
  sprout: FaSeedling,
  craft: FaHammer,
  lamp: FaLightbulb,
};

const HeroFeatureBar = () => (
  <div className="border-t border-lumora-cream/10 bg-[#14100D]/60 backdrop-blur-md">
    <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-14 py-4 md:py-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-5 sm:gap-4 md:gap-6 lg:gap-8">
        {heroFeatures.map((feature) => {
          const Icon = iconMap[feature.icon];
          return (
            <div
              key={feature.id}
              className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:justify-start sm:text-left gap-2 sm:gap-4 group min-w-0"
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-lumora-cream/15 flex items-center justify-center flex-shrink-0 group-hover:border-lumora-gold/40 transition-colors duration-300">
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-lumora-gold/80" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-lumora-cream tracking-wide leading-tight">{feature.title}</p>
                <p className="text-[10px] sm:text-[11px] text-lumora-muted mt-0.5 leading-tight">{feature.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

export default HeroFeatureBar;
