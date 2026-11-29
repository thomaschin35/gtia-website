import { greetings } from "./heroData";

/**
 * Greetings bar: "hello" in our members' languages, scrolling slowly just
 * above the footer as the page's sign-off. Purely decorative, so it is
 * hidden from screen readers. It pauses on hover, and stays still for
 * visitors who ask for reduced motion.
 */
const Greetings = () => {
  const row = (copy) => (
    <ul className="m-0 flex shrink-0 list-none items-center gap-8 p-0 pr-8" key={copy}>
      {greetings.map((greeting) => (
        <li key={greeting.word} lang={greeting.lang} className="flex items-center gap-8">
          <span className="text-h3 font-semibold whitespace-nowrap text-white">
            {greeting.word.replace(/[¡!]/g, "")}
          </span>
          <span className="size-1.5 shrink-0 rounded-pill bg-gold" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden border-b border-blue/25 bg-ink py-7"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
};

export default Greetings;
