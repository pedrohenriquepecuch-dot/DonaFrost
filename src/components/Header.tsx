import { useEffect, useState } from "react";
import Button from "./Button";
import Logo from "../assets/icons/logo.svg";
import Menu from "../assets/icons/hamburguer.svg";
import Close from "../assets/icons/close.svg";
import ArrowRightIcon from "./ArrowRightIcon";
import { scrollToSection } from "../utils/scrollToSection";
import "../styles/header.css";

const links = [
  { href: "#", label: "Home" },
  { href: "#solution", label: "Soluções" },
  { href: "#testimonials", label: "Depoimentos" },
  { href: "#pricing", label: "Preços" },
  { href: "#contact", label: "Contato" },
];

export default function Header() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Trava a rolagem da página enquanto o menu mobile está aberto
  useEffect(() => {
    const html = document.querySelector("html");
    if (html) {
      html.style.overflow = showMobileMenu ? "hidden" : "auto";
    }
  }, [showMobileMenu]);

  return (
    <header className="site-header">
      <nav className="container py-sm flex items-center justify-between">
        <a href="#" className="logo">
          <img src={Logo} alt="Logo DonaFrost" width={180} height={40} />
        </a>

        <div className="desktop-only">
          <ul className="flex gap-1">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="desktop-only">
          <div className="flex items-center">
            <a className="reverse-color ml-lg" href="#">Login</a>
            <Button text="Cadastre-se" icon={<ArrowRightIcon />} onClick={() => scrollToSection("pricing")} />
          </div>
        </div>

        <div className="mobile-menu">
          {showMobileMenu ? (
            <div className="mobile-menu-content">
              <div className="container flex">
                <ul>
                  {links.map((link) => (
                    <li key={link.label}>
                      <a onClick={() => setShowMobileMenu(false)} href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a onClick={() => setShowMobileMenu(false)} className="reverse-color" href="#">
                      Login
                    </a>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => setShowMobileMenu(false)}
                  className="btn-wrapper"
                  aria-label="Fechar menu"
                >
                  <img src={Close} alt="" width={24} height={24} />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowMobileMenu(true)}
              className="btn-wrapper"
              aria-label="Abrir menu"
            >
              <img src={Menu} alt="" width={24} height={24} />
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
