import { ParallaxReacStudio } from '@/components/ui/parallax-reac-studio';

export default function Home() {
  return (
    <>
      <ParallaxReacStudio />
      <div className="osmo-credits">
        <p className="osmo-credits__p">
          Resource by{' '}
          <a
            target="_blank"
            href="https://www.osmo.supply/"
            className="osmo-credits__p-a"
          >
            Osmo
          </a>
        </p>
      </div>
    </>
  );
}
