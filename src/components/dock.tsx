"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const DOCK_ITEMS = [
  {
    href: "/",
    label: "Omid Shabab",
    tooltip: "Omid Shabab",
    src: "/profile-image.png",
    external: false,
    avatar: true,
  },
  {
    href: "https://dastyare.social",
    label: "DS —",
    tooltip: "Dastyare Social — ORG",
    external: true,
    avatar: false,
  },
];

const Dock = () => {
  const dockRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(() => {
    const dock = dockRef.current;
    if (!dock) return;

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const animateIcons = (mouseX: number) => {
      const { left } = dock.getBoundingClientRect();
      const icons = dock.querySelectorAll<HTMLDivElement>(".dock-icon");

      const stats = Array.from(icons, (icon) => {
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

  return (
    <div className="flex shrink-0 w-full justify-center items-end">
      <div
        ref={dockRef}
        className="sticky bottom-0 mb-5 z-50 bg-primary/3 rounded-3xl flex gap-x-2 px-3 py-3 border border-primary/5 select-none"
      >
        {DOCK_ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <div
              key={item.href}
              className="dock-icon flex flex-col justify-start items-center relative group"
            >
              {/* Tooltip */}
              <span
                className="dock-tooltip pointer-events-none absolute z-[60] -top-5.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full backdrop-blur-sm tracking-tighter border border-primary/5 px-1 text-xs"
                style={{
                  opacity: 0,
                  transform: "translateX(-50%) translateY(4px)",
                }}
              >
                {item.tooltip}
              </span>

              <Link
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className={cn(
                  "h-10 w-10 flex justify-center items-center bg-primary/5 duration-900 overflow-hidden border border-primary/5",
                  item.avatar ? "rounded-full" : "rounded-xl",
                  active && "border-primary/15",
                )}
                aria-label={item.tooltip}
              >
                {item.avatar && item.src ? (
                  <div className="p-0.5 border border-primary/15 rounded-full">
                    <Image
                      src={item.src}
                      alt={item.label}
                      width={32}
                      height={32}
                      loading="lazy"
                      className="aspect-square rounded-full"
                    />
                  </div>
                ) : item.src ? (
                  <Image
                    src={item.src}
                    alt={item.label}
                    width={40}
                    height={40}
                    loading="lazy"
                    className="aspect-square"
                  />
                ) : (
                  <span
                    className="whitespace-nowrap text-xs"
                    dir={item.external ? "ltr" : undefined}
                  >
                    {item.label}
                  </span>
                )}
              </Link>

              <div
                className={`rounded-full w-1 h-1 mt-1 bg-primary/10 border border-primary/20 group-hover:border-primary/40 ${
                  active ? "border-primary/40 bg-primary/40" : ""
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dock;
