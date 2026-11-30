import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { testimonials, wordsPhotos } from "./testimonialsData";
import Eyebrow from "../shared/Eyebrow";
import { asset } from "@/lib/asset";

const autoplay = (slider) => {
  let timeout;
  let mouseOver = false;

  const clearNextTimeout = () => {
    clearTimeout(timeout);
  };

  const nextTimeout = () => {
    clearTimeout(timeout);
    if (mouseOver) return;
    timeout = setTimeout(() => {
      slider.next();
    }, 4000);
  };

  slider.on("created", () => {
    slider.container.addEventListener("mouseover", () => {
      mouseOver = true;
      clearNextTimeout();
    });
    slider.container.addEventListener("mouseout", () => {
      mouseOver = false;
      nextTimeout();
    });
    nextTimeout();
  });
  slider.on("dragStarted", clearNextTimeout);
  slider.on("animationEnded", nextTimeout);
  slider.on("updated", nextTimeout);
};

/**
 * Testimonials, "In their words": a few event photos pinned like prints on
 * the left, member quotes on the right (they auto-rotate once there are two
 * or more). Photos and quotes live in testimonialsData.js.
 */
const rotates = testimonials.length > 1;

const Testimonials = () => {
  const [sliderRef] = useKeenSlider(
    {
      loop: rotates,
      slides: { perView: 1 },
    },
    rotates ? [autoplay] : []
  );

  return (
    <section className="w-full bg-ink text-white">
      <div className="page-container grid items-center gap-14 py-section lg:grid-cols-2 lg:gap-20">
        <div
          data-reveal="scale"
          className="relative mx-auto aspect-square w-full max-w-[560px] sm:aspect-[6/5]"
        >
          {wordsPhotos.map((photo) => (
            <figure
              key={photo.src}
              className={`absolute m-0 rounded-chip bg-white p-2.5 pb-10 shadow-float transition-[rotate,scale] motion-safe:hover:scale-[1.03] motion-safe:hover:rotate-0 sm:p-3 sm:pb-12 ${photo.place}`}
              style={{ rotate: `${photo.tilt}deg` }}
            >
              <img
                src={asset(photo.src)}
                alt={photo.alt}
                className={`block w-full rounded-[2px] object-cover ${photo.ratio}`}
              />
              <figcaption className="absolute bottom-2.5 left-3.5 text-small font-semibold text-ink sm:bottom-3.5">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="flex min-w-0 flex-col items-start gap-8">
          <Eyebrow onDark data-reveal>
            IN THEIR WORDS
          </Eyebrow>

          <svg
            width="46"
            height="38"
            viewBox="0 0 46 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
            data-reveal
          >
            <path
              d="M0 38V22C0 9.85 7.4 1.6 19 0l2.4 7.2C14.6 9 11 13 11 18h7v20H0zm27 0V22C27 9.85 34.4 1.6 46 0l2.4 7.2C41.6 9 38 13 38 18h7v20H27z"
              fill="var(--color-gold)"
            />
          </svg>

          <div ref={sliderRef} data-reveal className="keen-slider w-full">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="keen-slider__slide flex flex-col items-start gap-8"
              >
                <blockquote className="m-0 text-h2 font-semibold leading-[1.35] text-white">
                  {item.quote}
                </blockquote>

                <div className="flex items-center gap-3.5">
                  {item.avatar ? (
                    <img
                      src={asset(item.avatar)}
                      alt=""
                      className="size-14 shrink-0 rounded-pill object-cover"
                    />
                  ) : (
                    <div
                      className="size-14 shrink-0 rounded-pill bg-gradient-to-br from-gold to-gt-gold"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex flex-col gap-0.5 text-left">
                    <span className="text-item font-semibold text-white">
                      {item.name}
                    </span>
                    <span className="text-small text-blue-100">
                      {item.meta}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
