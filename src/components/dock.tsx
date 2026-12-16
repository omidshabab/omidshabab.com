"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { useTranslations } from "next-intl";

const WORKSHOP_URL = "https://omidshabab-workshop.vercel.app/v1";
const SCORECARD_URL = "https://omidshabab-scorecard.vercel.app/v1";
const GUIDE_URL = "https://omidshabab-magnet.vercel.app/v1";

const PRODUCTS = [
  { key: "workshop", href: WORKSHOP_URL },
  { key: "scorecard", href: SCORECARD_URL },
  { key: "guide", href: GUIDE_URL },
] as const;

const Dock = () => {
  const dockRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const t = useTranslations("dock");

  useGSAP(() => {
    const dock = dockRef.current;
    if (!dock) return;

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const animateIcons = (mouseX: number) => {
      const { left } = dock.getBoundingClientRect();
      const icons = dock.querySelectorAll<HTMLDivElement>(".dock-icon");

      const stats = Array.from(icons).map((icon) => {
        const { left: iconLeft, width } = icon.getBoundingClientRect();
        const center = iconLeft - left + width / 2;
        const distance = Math.abs(mouseX - center);
        const intensity = Math.exp(-(distance ** 2.5) / 20000);
        return { icon, intensity };
      });

      const closest = stats.reduce((a, b) =>
        b.intensity > a.intensity ? b : a,
      );

      stats.forEach(({ icon, intensity }) => {
        gsap.to(icon, {
          scale: 1 + 0.1 * intensity,
          y: -15 * intensity,
          duration: 0.2,
          ease: "power1.out",
        });

        // Animate tooltip - only the closest icon can show its tooltip
        const showTooltip = icon === closest.icon && closest.intensity > 0.3;
        const tooltip = icon.querySelector<HTMLSpanElement>(".dock-tooltip");
        if (tooltip) {
          gsap.to(tooltip, {
            opacity: showTooltip ? 1 : 0,
            y: showTooltip ? 0 : 4,
            duration: 0.15,
            ease: "power2.out",
          });
        }
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { left } = dock.getBoundingClientRect();
      animateIcons(e.clientX - left);
    };

    const resetIcons = () => {
      dock.querySelectorAll<HTMLDivElement>(".dock-icon").forEach((icon) => {
        gsap.to(icon, {
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: "power1.out",
        });

        const tooltip = icon.querySelector<HTMLSpanElement>(".dock-tooltip");
        if (tooltip) {
          gsap.to(tooltip, {
            opacity: 0,
            y: 4,
            duration: 0.2,
            ease: "power2.in",
          });
        }
      });
    };

    dock.addEventListener("mousemove", handleMouseMove);
    dock.addEventListener("mouseleave", resetIcons);

    return () => {
      dock.removeEventListener("mousemove", handleMouseMove);
      dock.removeEventListener("mouseleave", resetIcons);
    };
  }, []);

  const tileClass =
    "h-10 w-10 flex justify-center items-center bg-primary/5 duration-900 overflow-hidden border border-primary/5";

  const tooltip = (text: string) => (
    <span
      className="dock-tooltip pointer-events-none absolute z-[60] bottom-full mb-2 left-1/2 whitespace-nowrap liquid-glass rounded-full tracking-tighter px-2 py-0.5 text-xs"
      style={{
        opacity: 0,
        transform: "translateX(-50%) translateY(4px)",
      }}
    >
      {text}
    </span>
  );

  const dot = (active = false) => (
    <div
      className={`rounded-full w-1 h-1 mt-1 bg-primary/10 border border-primary/20 group-hover:border-primary/40 ${
        active ? "border-primary/40 bg-primary/40" : ""
      }`}
    />
  );

  const homeActive = pathname === "/";

  return (
    <div className="flex shrink-0 w-full justify-center items-end">
      <div
        ref={dockRef}
        className="sticky bottom-0 mb-5 z-50 bg-primary/3 rounded-3xl flex justify-center items-center gap-x-2 px-2.5 py-3 border border-primary/5 select-none"
      >
        {/* Home — portrait */}
        <div className="dock-icon flex flex-col justify-start items-center relative group">
          {tooltip(t("home"))}
          <Link
            href="/"
            className={`${tileClass} rounded-full ${
              homeActive ? "border-primary/15" : ""
            }`}
            aria-label={t("home")}
          >
            <div className="p-0.5 border border-primary/15 rounded-full">
              <Image
                src="/profile-image.png"
                alt={t("home")}
                width={32}
                height={32}
                loading="lazy"
                className="aspect-square rounded-full"
              />
            </div>
          </Link>
          {dot(homeActive)}
        </div>

        {/* Lisa AI — avatar only, hoverable, no link for now */}
        <div className="dock-icon flex flex-col justify-start items-center relative group">
          {tooltip(t("lisa"))}
          <div
            className={`${tileClass} rounded-full`}
            aria-label={t("lisa")}
          >
            <div className="p-0.5 border border-primary/15 rounded-full">
              <Image
                src="/images/agents/lisa.webp"
                alt={t("lisa")}
                width={32}
                height={32}
                loading="lazy"
                className="aspect-square rounded-full"
              />
            </div>
          </div>
          {dot()}
        </div>

        {/* Other things I've made — two-character square tiles, secondary links */}
        {PRODUCTS.map((item) => (
          <div
            key={item.key}
            className="dock-icon flex flex-col justify-start items-center relative group"
          >
            {tooltip(t(`${item.key}_tooltip`))}
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${tileClass} rounded-xl whitespace-nowrap text-xs`}
              aria-label={t(`${item.key}_tooltip`)}
            >
              {t(item.key)}
            </a>
            {dot()}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dock;
