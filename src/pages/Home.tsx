import Header from "../components/Header";
import Button from "../components/Button";
import Card from "../components/Card";
import TestimonialCard from "../components/TestimonialCard";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { scrollToSection } from "../utils/scrollToSection";

import Champion from "../assets/icons/champion.svg";
import Healthy from "../assets/icons/healthy.svg";
import Delivery from "../assets/icons/delivery.svg";
import Check from "../assets/icons/check.svg";
import ProfileImageOne from "../assets/images/profileOne.svg";
import ProfileImageTwo from "../assets/images/profileTwo.svg";
import ProfileImageThree from "../assets/images/profileThree.svg";
import ProfileImageFour from "../assets/images/profileFour.svg";

import "../styles/utility.css";
import "../styles/hero.css";
import "../styles/solution.css";
import "../styles/testimonials.css";
import "../styles/pricing.css";

// Dados dos cartões de Soluções (usados pelo componente Card)
const solutions = [
  {
    icon: Champion,
    iconAlt: "ícone campeão",
    title: "Produto Vencedor",
    description:
      "Ideia matadora, nosso time já ganhou diversos eventos de inovação com nosso produto, entre eles podemos citar o CityFarm da FAG e Startup Garage.",
  },
  {
    icon: Healthy,
    iconAlt: "ícone coração",
    title: "100% Saudável",
    description:
      "Cardápio montado com nutricionistas, sem conservantes e com ingredientes frescos. Sabor de comida caseira sem sair do shape.",
  },
  {
    icon: Delivery,
    iconAlt: "ícone caminhão de entrega",
    title: "Entrega Rápida",
    description:
      "Pediu, chegou! Entregamos congelado na sua porta, é só colocar no micro-ondas e em poucos minutos o almoço está pronto.",
  },
];

// Dados dos depoimentos (usados pelo componente TestimonialCard)
const testimonials = [
  {
    image: ProfileImageOne,
    testimony:
      "Desde que comecei a pedir, não fico mais sem almoço nos dias corridos. A lasanha é igualzinha à da minha avó!",
    stars: 5,
    name: "Mariana Souza",
    role: "Nutricionista",
  },
  {
    image: ProfileImageTwo,
    testimony:
      "Trabalho de home office e a DonaFrost salvou minha rotina. Comida saborosa, saudável e chega rapidinho.",
    stars: 4,
    name: "Carlos Lima",
    role: "Desenvolvedor",
  },
  {
    image: ProfileImageThree,
    testimony:
      "Moro sozinha e odiava cozinhar só pra mim. Agora tenho marmitas variadas no freezer a semana toda.",
    stars: 5,
    name: "Fernanda Alves",
    role: "Estudante de ADS",
  },
  {
    image: ProfileImageFour,
    testimony:
      "Indico para todos os meus alunos. Porção certa, bem temperada e com os macros que a dieta pede.",
    stars: 4,
    name: "Rafael Costa",
    role: "Personal Trainer",
  },
];

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* ===== HERO ===== */}
        <section id="hero">
          <span className="hero-shape hero-shape-small" aria-hidden="true" />
          <span className="hero-shape hero-shape-big" aria-hidden="true" />

          <div className="container content">
            <p className="desktop-only">Olá</p>
            <h1>Comida de mãe direto no seu apê!</h1>
            <p>
              Já pensou em matar a saudade daquela comida caseira? O melhor de tudo, nossas receitas
              são 100% saudáveis, bora entrar no shape.
            </p>
            <div className="flex gap-1">
              <span>
                <Button text="Cadastre-se" onClick={() => scrollToSection("pricing")} />
              </span>
              <span className="desktop-only">
                <Button text="Veja mais" secondary onClick={() => scrollToSection("solution")} />
              </span>
            </div>
          </div>
        </section>

        {/* ===== SOLUÇÕES ===== */}
        <section className="container" id="solution">
          <header>
            <span>
              <h2>Soluções</h2>
              <span className="desktop-only">
                <h2>Sob medida para você</h2>
              </span>
            </span>
            <p>
              Inovação é com a gente! A <strong>DonaFrost</strong> já conquistou diversos clientes,
              seja você mais um deles, veja tudo que pode ganhar com nossos serviços.
            </p>
          </header>

          <section className="even-columns">
            {solutions.map((solution) => (
              <Card
                key={solution.title}
                icon={solution.icon}
                iconAlt={solution.iconAlt}
                title={solution.title}
                description={solution.description}
              />
            ))}
          </section>
        </section>

        {/* ===== DEPOIMENTOS ===== */}
        <section id="testimonials">
          <header>
            <span>
              <p className="desktop-only">Conselho de quem conhece</p>
              <h2>Cada cliente importa!</h2>
            </span>
            <p>
              Quem já pediu sabe da qualidade das nossas receitas, estamos tirando aquela ideia de que
              comida congelada tem de ser algo sem gosto, acompanhe abaixo os testemunhos de quem já
              comprou e aprovou.
            </p>
          </header>

          <section className="carousel">
            {/* O conteúdo é repetido 2x para o carrossel girar sem "buraco" no final */}
            {[1, 2].map((copy) => (
              <div className="carousel-content" key={copy} aria-hidden={copy === 2}>
                {testimonials.map((testimonial) => (
                  <TestimonialCard
                    key={testimonial.name}
                    image={testimonial.image}
                    testimony={testimonial.testimony}
                    stars={testimonial.stars}
                    name={testimonial.name}
                    role={testimonial.role}
                  />
                ))}
              </div>
            ))}
          </section>
        </section>

        {/* ===== PLANOS ===== */}
        <section id="pricing" className="container">
          <header>
            <p className="desktop-only">Planos e preços</p>
            <h2>Nossos planos</h2>
          </header>

          <section className="even-columns gap-1.5">
            <div className="pricing-card">
              <span className="plan">
                <h3>Básico</h3>
                <p>Você tem direito a uma prova das comidas DonaFrost.</p>
              </span>
              <h2>Grátis</h2>
              <Button text="Pedir agora" secondary onClick={() => scrollToSection("contact")} />
              <span className="hr" />
              <ul className="features">
                <li>
                  <img src={Check} alt="ícone check" width={24} height={24} />
                  <p>Retire na loja</p>
                </li>
                <li>
                  <img src={Check} alt="ícone check" width={24} height={24} />
                  <p>Apenas 1 por CPF</p>
                </li>
                <li>
                  <img src={Check} alt="ícone check" width={24} height={24} />
                  <p>Escolha 1 prato do cardápio</p>
                </li>
              </ul>
            </div>

            <div className="pricing-card premium">
              <span className="bonus">
                <p>1º MÊS COM DESCONTO</p>
              </span>
              <span className="plan">
                <h3>Premium</h3>
                <p>Para quem precisa de uma marmita diária, muito saborosa.</p>
              </span>
              <span className="price">
                <h2>R$ 89,90</h2>
                <p>/mês</p>
              </span>
              <Button text="Pedir agora" onClick={() => scrollToSection("contact")} />
              <span className="hr" />
              <ul className="features">
                <li>
                  <img src={Check} alt="ícone check" width={24} height={24} />
                  <p>2 Entregas</p>
                </li>
                <li>
                  <img src={Check} alt="ícone check" width={24} height={24} />
                  <p>5 Refeições por semana</p>
                </li>
                <li>
                  <img src={Check} alt="ícone check" width={24} height={24} />
                  <p>2 Sucos por semana</p>
                </li>
              </ul>
            </div>

            <div className="pricing-card">
              <span className="plan">
                <h3>Empresarial</h3>
                <p>Refeições saudáveis para o time da sua empresa.</p>
              </span>
              <span className="price">
                <h2>R$ 19,90</h2>
                <p>/refeição</p>
              </span>
              <Button text="Pedir orçamento" secondary onClick={() => scrollToSection("contact")} />
              <span className="hr" />
              <ul className="features">
                <li>
                  <img src={Check} alt="ícone check" width={24} height={24} />
                  <p>Mínimo de 20 refeições</p>
                </li>
                <li>
                  <img src={Check} alt="ícone check" width={24} height={24} />
                  <p>Entrega na empresa</p>
                </li>
                <li>
                  <img src={Check} alt="ícone check" width={24} height={24} />
                  <p>Cardápio personalizado</p>
                </li>
              </ul>
            </div>
          </section>
        </section>

        {/* ===== CONTATO ===== */}
        <Contact />
      </main>

      {/* ===== FOOTER ===== */}
      <Footer />
    </>
  );
}
