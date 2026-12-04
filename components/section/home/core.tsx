'use client';

const CLOUD_LAYERS = [
  { width: '650px', top: '50%', left: '50%', opacity: 1, z: 15 },
  { width: '520px', top: '15%', left: '15%', opacity: 0.95, z: 12 },
  { width: '550px', top: '20%', left: '85%', opacity: 0.95, z: 12 },
  { width: '500px', top: '85%', left: '15%', opacity: 0.95, z: 12 },
  { width: '550px', top: '85%', left: '85%', opacity: 0.95, z: 12 },
  { width: '430px', top: '5%', left: '45%', opacity: 0.85, z: 9 },
  { width: '450px', top: '40%', left: '5%', opacity: 0.85, z: 10 },
  { width: '420px', top: '45%', left: '95%', opacity: 0.85, z: 10 },
  { width: '450px', top: '95%', left: '45%', opacity: 0.85, z: 9 },
  { width: '300px', top: '25%', left: '30%', opacity: 0.75, z: 5 },
  { width: '280px', top: '35%', left: '75%', opacity: 0.75, z: 5 },
  { width: '300px', top: '65%', left: '20%', opacity: 0.75, z: 5 },
  { width: '280px', top: '70%', left: '85%', opacity: 0.75, z: 5 },
  { width: '350px', top: '5%', left: '100%', opacity: 0.6, z: 3 },
  { width: '350px', top: '50%', left: '0%', opacity: 0.6, z: 3 },
  { width: '350px', top: '100%', left: '100%', opacity: 0.6, z: 3 },
];

export { CLOUD_LAYERS };

export default function Core() {
  return (
    <section
      className="core-reveal absolute inset-0 z-20 overflow-hidden bg-[#328EE1]"
      style={{
        WebkitMaskImage:
          'radial-gradient(circle at 50% 50%, #000 0px, transparent 0px)',
        maskImage:
          'radial-gradient(circle at 50% 50%, #000 0px, transparent 0px)',
      }}
    >
      <div className="core-zoom relative flex h-full w-full items-center justify-center will-change-transform">

        {/* background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#f5eee9]/20"
        />

        {/* CLOUDS */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {CLOUD_LAYERS.map((cloud, index) => (
            <img
              key={index}
              src="/images/home/core/cloud.png"
              alt=""
              draggable={false}
              className="white-cloud absolute max-w-none object-contain select-none"
              style={{
                width: `clamp(
                  200px,
                  ${parseInt(cloud.width) / 14}vw,
                  ${cloud.width}
                )`,
                top: cloud.top,
                left: cloud.left,
                zIndex: cloud.z,
                opacity: cloud.opacity,
                filter: 'grayscale(1) brightness(1.12)',
                willChange: 'transform, opacity',
              }}
            />
          ))}
        </div>

        {/* TEXT — ALWAYS ABOVE CLOUDS */}
        <div
          className="
            core-content
            relative
            z-[50]
            mx-auto
            w-full
            max-w-[1050px]
            px-5
            text-center
          "
        >
          <h2
            className="
              text-brand-navy
              font-primary
              text-[29px]
              leading-[1.2]
              font-normal
              tracking-[-0.8px]
              sm:text-[39px]
              sm:leading-[1.15]
              md:text-[45px]
              lg:text-[52px]
            "
          >
            <span className="core-line block">
              The Possibilities Are Infinite.
            </span>

            <span className="core-line block">
              The Signature Is{' '}
              <span className="text-brand-gold">
                INFINIUM.
              </span>
            </span>
          </h2>
        </div>

      </div>
    </section>
  );
}
