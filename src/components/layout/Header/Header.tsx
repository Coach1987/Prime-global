"use client";

import { useEffect, useState } from "react";
import { useScrolled } from "@/lib/hooks/useScrolled";
import { cn } from "@/lib/utils/cn";
import { Logo } from "./Logo";
import { NavMenu } from "./NavMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MenuToggle } from "./MenuToggle";
import { MobileMenu } from "./MobileMenu";
import { AuthActions } from "./AuthActions";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export function Header() {
  const scrolled = useScrolled(60);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width:1280px)");
    const handle = () => mq.matches && setMenuOpen(false);

    mq.addEventListener("change", handle);

    return () => mq.removeEventListener("change", handle);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "h-[72px] border-b border-[#c9ab76]/20 bg-[var(--pg-header-bg)] backdrop-blur-[30px] shadow-[0_18px_50px_rgb(var(--pg-shadow-rgb,0_0_0)/calc(0.35*var(--pg-shadow-gain,1)))] md:h-[74px]"
            : "h-[72px] bg-transparent md:h-[92px]"
        )}
      >
        <div className="relative mx-auto flex h-full max-w-[1380px] items-center justify-between px-4 ltr:pl-2 rtl:pr-2 sm:px-5 sm:ltr:pl-3 sm:rtl:pr-3 md:px-10">

          <div className="origin-left rtl:origin-right">
            <Logo scrolled={scrolled} />
          </div>

          <NavMenu />

          <div className="flex items-center gap-4">

            <AuthActions />

            <div className="hidden xl:block">
              <LanguageSwitcher />
            </div>

            {/* With the full navigation this sits in the bar's own side padding,
                so the navigation keeps exactly the width it had. */}
            <ThemeToggle variant="compact" className="xl:absolute xl:end-1" />

            <MenuToggle
              open={menuOpen}
              onToggle={() => setMenuOpen((v) => !v)}
            />

          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
