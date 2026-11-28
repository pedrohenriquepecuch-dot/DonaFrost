import Logo from "../assets/icons/logo.svg";
import LogoLight from "../assets/icons/logo-light.svg";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "./SocialIcons";
import "../styles/footer.css";

const columns = [
  {
    title: "Empresa",
    links: [
      { label: "Sobre nós", href: "#solution" },
      { label: "Faça parte do time", href: "#contact" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Funcionalidades",
    links: [
      { label: "Cardápio da semana", href: "#solution" },
      { label: "Planos e preços", href: "#pricing" },
      { label: "Depoimentos", href: "#testimonials" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "IOS & Android", href: "#" },
      { label: "Teste a Demo", href: "#pricing" },
      { label: "Clientes", href: "#testimonials" },
      { label: "Contato", href: "#contact" },
    ],
  },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com", icon: <InstagramIcon /> },
  { label: "Facebook", href: "https://www.facebook.com", icon: <FacebookIcon /> },
  { label: "YouTube", href: "https://www.youtube.com", icon: <YoutubeIcon /> },
];

// Ano atual para o copyright (calculado uma vez, fora do componente)
const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <a href="#">
            {/* No mobile o fundo é roxo, então usamos a versão clara da logo */}
            <picture>
              <source media="(width >= 1280px)" srcSet={Logo} />
              <img src={LogoLight} alt="Logo DonaFrost" width={180} height={40} />
            </picture>
          </a>
          <div className="social-links">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`DonaFrost no ${social.label}`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <p className="container">
          <span>Feito com amor na aula de Programação Web 💜 </span>
          <span>
            ©{year} DonaFrost<span className="desktop-only"> -</span>{" "}
          </span>
          <span>Todos os direitos reservados.</span>
        </p>
      </div>
    </footer>
  );
}
