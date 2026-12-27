import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import InViewVideo from "@/components/ui/InViewVideo";

/**
 * REELS
 * - `instagramHref`  the reel on Instagram (always used for the Instagram icon).
 * - `video`          OPTIONAL direct .mp4 link of the same reel. When set, the card plays that
 *                    file: autoplay, muted, looping, no controls, no play button, nothing but video.
 *                    When empty, the card falls back to the Instagram player, cropped to the video.
 */
// const reels: {
//   id: number;
//   product: string;
//   productHref: string;
//   instagramHref: string;
//   video?: string;
// }[] = [
//   {
//     id: 1,
//     product: "The Festive Edit",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV1.mp4",
//   },
//   {
//     id: 2,
//     product: "Statement Jewellery",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV2.mp4",
//   },
//   {
//     id: 3,
//     product: "The Signature Look",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV3.mp4",
//   },
//   {
//     id: 4,
//     product: "Occasion Wear",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV4.mp4",
//   },
//   {
//     id: 5,
//     product: "Everyday Elegance",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV5.mp4",
//   },
//   {
//     id: 6,
//     product: "The Festive Edit",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV6.mp4",
//   },
//   {
//     id: 7,
//     product: "Statement Jewellery",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV7.mp4",
//   },
//   {
//     id: 8,
//     product: "The Signature Look",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV8.mp4",
//   },
//   {
//     id: 9,
//     product: "Occasion Wear",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV9.mp4",
//   },
//   {
//     id: 10,
//     product: "Everyday Elegance",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV18.mp4",
//   },
//   {
//     id: 11,
//     product: "The Festive Edit",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV15.mp4",
//   },
//   {
//     id: 12,
//     product: "Statement Jewellery",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV16.mp4",
//   },
//   {
//     id: 13,
//     product: "The Signature Look",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV17.mp4",
//   },
//   {
//     id: 14,
//     product: "Everyday Elegance",
//     productHref: "/shop",
//     instagramHref: "https://www.instagram.com/israayaindiaofficial/",
//     video:
//       "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV19.mp4",
//   },
// ];

const reels: {
  id: number;
  product: string;
  productHref: string;
  instagramHref: string;
  video?: string;
}[] = [
  {
    id: 1,
    product: "The Festive Edit",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV6.mp4",
  },
  {
    id: 2,
    product: "The Festive Edit",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRNV2.mp4",
  },
  {
    id: 3,
    product: "The Festive Edit",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRNV3.mp4",
  },
  {
    id: 4,
    product: "The Festive Edit",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV15.mp4",
  },
  {
    id: 5,
    product: "The Festive Edit",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV2.mp4",
  },
  {
    id: 6,
    product: "Statement Jewellery",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV3.mp4",
  },
  {
    id: 7,
    product: "Occasion Wear",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV17.mp4",
  },
  {
    id: 8,
    product: "Occasion Wear",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRNVC8.mp4",
  },
  {
    id: 9,
    product: "Occasion Wear",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRNVC9.mp4",
  },
  {
    id: 10,
    product: "Occasion Wear",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRNVC10.mp4",
  },
  {
    id: 11,
    product: "The Signature Look",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV1.mp4",
  },
  {
    id: 12,
    product: "The Signature Look",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV4.mp4",
  },
  {
    id: 13,
    product: "Everyday Elegance",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV5.mp4",
  },
  {
    id: 14,
    product: "The Festive Edit",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV18.mp4",
  },
  {
    id: 15,
    product: "Statement Jewellery",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV7.mp4",
  },
  {
    id: 16,
    product: "The Signature Look",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV8.mp4",
  },
  {
    id: 17,
    product: "Occasion Wear",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV9.mp4",
  },
  {
    id: 18,
    product: "Statement Jewellery",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV16.mp4",
  },
    {
    id: 19,
    product: "Statement Jewellery",
    productHref: "/shop",
    instagramHref: "https://www.instagram.com/israayaindiaofficial/",
    video:
      "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/ISRV19.mp4",
  },
];

type Reel = (typeof reels)[number];

/* Instagram embed geometry (px, measured at the embed's 320px width). Tweak if the crop is off. */
const EMBED_W = 320;
const EMBED_HEADER = 56;
const EMBED_VIDEO_H = 400;
const CARD_RATIO = 16 / 9;

function getEmbedSrc(url: string) {
  const match = url.match(/instagram\.com\/(?:reel|reels|p)\/([^/?#]+)/);
  return match ? `https://www.instagram.com/reel/${match[1]}/embed` : null;
}

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CroppedEmbed({
  src,
  title,
  width,
}: {
  src: string;
  title: string;
  width: number;
}) {
  if (!width) return null;
  const cardH = width * CARD_RATIO;
  const k = Math.max(width / EMBED_W, cardH / EMBED_VIDEO_H);
  const tx = -(EMBED_W * k - width) / 2;
  const ty = -EMBED_HEADER * k;
  return (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      scrolling="no"
      className="absolute left-0 top-0 border-0"
      style={{
        width: EMBED_W,
        height: EMBED_HEADER + EMBED_VIDEO_H + 400,
        transformOrigin: "top left",
        transform: `translate(${tx}px, ${ty}px) scale(${k})`,
      }}
    />
  );
}

function ReelCard({
  reel,
  scrollerRef,
  sectionNear,
}: {
  reel: Reel;
  scrollerRef: RefObject<HTMLDivElement | null>;
  sectionNear: boolean;
}) {
  const boxRef = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(0);
  const [nearInTrack, setNearInTrack] = useState(false);
  const embedSrc = getEmbedSrc(reel.instagramHref);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Horizontal: is this card on (or one card away from) the visible part of the track?
  useEffect(() => {
    const el = boxRef.current;
    const root = scrollerRef.current;
    if (!el || !root) return;
    const io = new IntersectionObserver(
      ([entry]) => setNearInTrack(entry.isIntersecting),
      {
        root,
        rootMargin: "0px 400px",
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [scrollerRef]);

  const near = nearInTrack && sectionNear;

  return (
    <article
      ref={boxRef}
      className="group relative aspect-[9/16] min-w-0 shrink-0 snap-start overflow-hidden rounded-[10px] bg-[#d8d0c7] basis-[calc((100%-24px)/3)] sm:basis-[calc((100%-32px)/3)] lg:basis-[calc((100%-120px)/5)]"
    >
      {reel.video ? (
        <InViewVideo
          src={reel.video}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : embedSrc ? (
        near && (
          <CroppedEmbed
            src={embedSrc}
            title={`${reel.product} – Instagram reel`}
            width={width}
          />
        )
      ) : (
        <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
          <p className="font-serif text-lg text-[#49413b]">{reel.product}</p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/10 via-transparent to-black/50" />

      {/* <div className="absolute inset-x-2 bottom-2 z-[3] flex flex-wrap items-center justify-between gap-2 sm:inset-x-3 sm:bottom-3">
        <a
          href={reel.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${reel.product} on Instagram`}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-white transition-colors hover:bg-black/55"
        >
          <InstagramIcon size={16} />
        </a>

        <Link
          to={reel.productHref}
          className="flex grow items-center justify-between gap-2 whitespace-nowrap sm:grow-0 sm:ml-auto rounded-lg bg-black/30 p-2 transition-colors hover:bg-white/90"
        >
          <span className="min-w-0">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.22em] text-[#ffffff]">Shop the look</span>
          </span>
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#201e1d] text-white transition-transform duration-300 group-hover:rotate-12">
            <ArrowUpRight size={10} strokeWidth={1.7} />
          </span>
        </Link>
      </div> */}
      <div className="absolute inset-x-1.5 bottom-1.5 z-[3] flex flex-wrap items-center justify-between gap-1.5 sm:inset-x-3 sm:bottom-3 sm:gap-2">
        <a
          href={reel.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${reel.product} on Instagram`}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-black/35 text-white transition-colors hover:bg-black/55 sm:h-9 sm:w-9"
        >
          <InstagramIcon size={14} />
        </a>

        <Link
          to={reel.productHref}
          className="flex grow items-center justify-center gap-2 rounded-lg bg-black/30 px-1 py-1.5 text-center transition-colors hover:bg-white/90 sm:ml-auto sm:grow-0 sm:justify-between sm:whitespace-nowrap sm:p-2"
        >
          <span className="min-w-0">
            <span className="block text-[8px] font-semibold uppercase leading-tight tracking-[0.05em] text-white sm:text-[9px] sm:tracking-[0.22em]">
              Shop the look
            </span>
          </span>
          <span className="hidden h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#201e1d] text-white transition-transform duration-300 group-hover:rotate-12 sm:flex">
            <ArrowUpRight size={10} strokeWidth={1.7} />
          </span>
        </Link>
      </div>
    </article>
  );
}

export default function ReelsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [sectionNear, setSectionNear] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  // Vertical: only keep Instagram players alive while the section is near the screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setSectionNear(entry.isIntersecting),
      {
        rootMargin: "300px 0px",
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setOverflowing(max > 4);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const second = el.children[1] as HTMLElement | undefined;
    const step =
      first && second
        ? second.offsetLeft - first.offsetLeft
        : el.clientWidth / 2;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const navBtn =
    "flex h-12 w-12 items-center justify-center rounded-full border border-[#201e1d]/25 text-[#201e1d] transition-colors duration-300 hover:bg-[#201e1d] hover:text-white disabled:pointer-events-none disabled:opacity-30";

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#faf7f2] px-4 py-16 sm:px-6 sm:py-20 lg:px-[4.1%] lg:py-24"
    >
      <div className="mx-auto max-w-[1700px]">
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#77706a] sm:text-xs">
            In Motion
          </p>
          <h2
            className="mt-5 text-[clamp(2.7rem,5vw,2.1rem)] italic leading-none text-[#292522]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Shop by reels
          </h2>
        </div>

        <div
          ref={scrollerRef}
          className="mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth sm:mt-16 sm:gap-4 lg:gap-[30px] [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {reels.map((reel) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              scrollerRef={scrollerRef}
              sectionNear={sectionNear}
            />
          ))}
        </div>

        {overflowing && (
          <div className="mt-10 flex items-center justify-center gap-4 sm:mt-12">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous reels"
              className={navBtn}
            >
              <ArrowLeft size={18} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next reels"
              className={navBtn}
            >
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
