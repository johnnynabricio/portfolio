import ButtonMenu from '../../ui/BottonMenu' 
import usePortfolioStore from "../../../store/usePortfolioStore";
import { useEffect, useRef, useLayoutEffect } from "react";
import gsap from "gsap";

export function Menu() {
  const menuRef = useRef(null);
  const tlRef = useRef(null);
  const isFirstRender = useRef(true);

  const { isMenuOpen, setIsMenuOpen } = usePortfolioStore();

  // Placement initial sans animation (évite le flash)
  useLayoutEffect(() => {
    gsap.set(menuRef.current, { x: isMenuOpen ? "0%" : "100%" });
  }, []);

  useEffect(() => {
    // Ignore le premier rendu car le placement est déjà fait
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Nettoie l'ancien timeline avant d'en créer un nouveau
    if (tlRef.current) tlRef.current.kill();

    const ctx = gsap.context(() => {
      const menuElement = menuRef.current;
      tlRef.current = gsap.timeline();

      if (isMenuOpen) {
        // Ouverture : glisse depuis la droite
        tlRef.current.to(menuElement, {
          x: "0%",
          duration: 0.3,
          ease: "easeInOut",
        });
      } else {
        // Fermeture : sort complètement vers la droite
        tlRef.current.to(menuElement, {
          x: "100%",
          duration: 0.3,
          ease: "easeInOut",
        });
      }
    }, menuRef);

    // Nettoyage de toutes les animations créées dans ce contexte
    return () => ctx.revert();
  }, [isMenuOpen]);

  const menuItems = [
    { label: "HERO", href: "#Hero" },
    { label: "A PROPOS", href: "#About" },
    { label: "SKILLS", href: "#Skills" },
    { label: "PROJECTS", href: "#Projects" },
    { label: "PROCESS", href: "#Process" },
    { label: "CONTACT", href: "#Contact" },
    { label: "FOOTER", href: "#Footer" },
  ];

  const style = {
    nav: "flex flex-col items-center justify-center space-y-4 bg-transparent backdrop-blur-lg z-50 w-2/3 h-2/3 fixed top-1 right-0 rounded-2xl font-extrabold text-4xl text-white",
    a: "relative group block w-full text-white hover:text-transparent transition-none",
    span:
      "absolute top-0 left-0 w-full h-full flex items-center justify-start bg-red-500 text-black [clip-path:polygon(0_50%,100%_50%,100%_50%,0_50%)] group-hover:[clip-path:polygon(0_0,100%_0,100%_100%,0%_100%)] transition-all duration-500 ease-[cubic-bezier(.1,.5,.5,1)]",
  };

  return (
    <nav className={style.nav} ref={menuRef}>
      <ul className="w-full space-y-2">
        <div className="flex justify-end px-4">
          {isMenuOpen && (
            <ButtonMenu
              className="bg-violet-800"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            />
          )}
        </div>
        {menuItems.map((item, index) => (
          <li key={item.label} className="px-4">
            <a
              href={item.href}
              className={style.a}
              onClick={(e) => {
                e.preventDefault(); // Évite un rechargement brutal
                setIsMenuOpen(false); // Ferme via le store → l’effet joue l’animation
              }}
            >
              {item.label}
              <span className={style.span}>{item.label}</span>
            </a>
            {index < menuItems.length - 1 && (
              <hr className="border-gray-600 my-2" />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}