const PARTICLE_POSITIONS = [
  [15, 22], [42, 35], [68, 18], [82, 52], [28, 68], [58, 78], [35, 45], [75, 28],
];

const HeroBackdrop = () => (
  <div
    className="absolute inset-0 overflow-hidden pointer-events-none z-0"
    aria-hidden
    data-nav-bg-gradient="#0a0806,#1a1109,#0a0806"
  >
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1600210492496-724fe5c67fb9?w=1280&q=75&auto=format&fit=crop')",
      }}
    />

    <div className="absolute inset-0 bg-gradient-to-r from-[#0a0806]/95 via-[#0a0806]/70 to-[#0a0806]/25" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0806] via-[#0a0806]/40 to-transparent" />
    <div className="absolute inset-0 bg-gradient-to-b from-[#0a0806]/80 via-transparent to-transparent h-40" />

    <div
      className="absolute top-[28%] left-[52%] w-[380px] h-[380px] -translate-x-1/2 rounded-full opacity-50 blur-[60px]"
      style={{ background: 'radial-gradient(circle, rgba(255,140,40,0.5) 0%, transparent 70%)' }}
    />

    <div
      className="absolute -bottom-4 -left-24 w-[360px] h-[280px] opacity-60 bg-contain bg-no-repeat bg-bottom"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1509423350718-b407f379d172?w=600&q=70&auto=format&fit=crop')",
        filter: 'brightness(0.15)',
        maskImage: 'linear-gradient(to top right, black 30%, transparent 80%)',
        WebkitMaskImage: 'linear-gradient(to top right, black 30%, transparent 80%)',
      }}
    />
    <div
      className="absolute -bottom-4 -right-20 w-[320px] h-[260px] opacity-50 bg-contain bg-no-repeat bg-bottom scale-x-[-1]"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1509423350718-b407f379d172?w=600&q=70&auto=format&fit=crop')",
        filter: 'brightness(0.15)',
        maskImage: 'linear-gradient(to top left, black 30%, transparent 80%)',
        WebkitMaskImage: 'linear-gradient(to top left, black 30%, transparent 80%)',
      }}
    />

    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,transparent_0%,rgba(5,4,3,0.55)_100%)]" />

    <div className="absolute inset-0 opacity-40">
      {PARTICLE_POSITIONS.map(([left, top], i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[#FFB860]"
          style={{ left: `${left}%`, top: `${top}%`, opacity: 0.5 + (i % 3) * 0.15 }}
        />
      ))}
    </div>
  </div>
);

export default HeroBackdrop;
