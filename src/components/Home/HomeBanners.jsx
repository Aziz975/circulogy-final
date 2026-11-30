import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { assetUrl, bannerApi } from "../../lib/api";
import { isInternalLink } from "../../lib/siteSettings";

const AUTOPLAY_MS = 6000;

// One request per page load, shared by both placements.
let bannersPromise = null;
const loadBanners = () => {
  if (!bannersPromise) {
    bannersPromise = bannerApi
      .listPublic()
      .then((res) => (Array.isArray(res.data) ? res.data : []))
      .catch(() => {
        bannersPromise = null;
        return [];
      });
  }
  return bannersPromise;
};

function BannerLink({ url, className, children }) {
  if (isInternalLink(url)) {
    return (
      <Link to={url} className={className}>
        {children}
      </Link>
    );
  }
  const external = /^https?:/i.test(url);
  return (
    <a
      href={url}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={className}
    >
      {children}
    </a>
  );
}

// Banners managed in Admin > Banners. placement: "top" (above the hero) or "after_hero".
export default function HomeBanners({ placement }) {
  const [banners, setBanners] = useState([]);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    loadBanners().then((rows) => {
      if (active) setBanners(rows.filter((b) => b.placement === placement));
    });
    return () => {
      active = false;
    };
  }, [placement]);

  const count = banners.length;

  useEffect(() => {
    if (count < 2 || paused || reduceMotion) return undefined;
    const timer = setInterval(() => setCurrent((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [count, paused, reduceMotion]);

  if (!count) return null;

  const index = current % count;
  const banner = banners[index];
  const go = (step) => setCurrent((i) => (i + step + count) % count);
  const hasText = banner.title || banner.subtitle;
  // Without a button label, the whole banner image becomes the link.
  const wholeBannerLink = banner.link_url && !banner.link_label;

  const slide = (
    <>
      <picture>
        {banner.mobile_image && (
          <source media="(max-width: 639px)" srcSet={assetUrl(banner.mobile_image)} />
        )}
        <img
          src={assetUrl(banner.image)}
          alt={banner.title || "Circulogy announcement"}
          className="absolute inset-0 h-full w-full object-cover"
          loading={placement === "top" ? "eager" : "lazy"}
        />
      </picture>

      {hasText && (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
          <div className="relative z-10 flex h-full max-w-[1600px] flex-col justify-center px-6 sm:px-10 lg:px-[72px]">
            <div className="max-w-[640px]">
              {banner.title && (
                <h2 className="text-[26px] font-bold leading-tight text-white sm:text-[38px] lg:text-[48px]">
                  {banner.title}
                </h2>
              )}
              {banner.subtitle && (
                <p className="mt-3 text-[15px] leading-relaxed text-[#d7dfdd] sm:mt-4 sm:text-[18px]">
                  {banner.subtitle}
                </p>
              )}
              {banner.link_url && banner.link_label && (
                <BannerLink
                  url={banner.link_url}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#19cdb5] px-6 py-3 text-[14px] font-semibold text-black transition hover:bg-white sm:text-[15px]"
                >
                  {banner.link_label}
                  <ArrowRight size={17} />
                </BannerLink>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Announcements"
      className="relative w-full overflow-hidden bg-[#151515]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[4/3] w-full sm:aspect-[21/9] lg:aspect-[3/1]">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={banner.id}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            {wholeBannerLink ? (
              <BannerLink url={banner.link_url} className="block h-full w-full">
                {slide}
              </BannerLink>
            ) : (
              slide
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous banner"
            className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white transition hover:bg-[#19cdb5] hover:text-black"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next banner"
            className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white transition hover:bg-[#19cdb5] hover:text-black"
          >
            <ChevronRight size={24} />
          </button>
          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {banners.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Show banner ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-[#19cdb5]" : "w-2 bg-white/70"}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
