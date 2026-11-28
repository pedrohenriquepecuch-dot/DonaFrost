import Star from "../assets/icons/star.svg";
import StarOuter from "../assets/icons/star-outer.svg";

// DESAFIO (Parte Cinco): cartão de depoimento reutilizável.
// Texto, imagem de perfil e quantidade de estrelas chegam por parâmetro (props).
interface ITestimonialCardProps {
  image: string;
  testimony: string;
  stars: number; // de 0 a 5
  name: string;
  role: string;
}

const MAX_STARS = 5;

export default function TestimonialCard({ image, testimony, stars, name, role }: ITestimonialCardProps) {
  // Garante que a nota fique entre 0 e 5
  const filledStars = Math.max(0, Math.min(MAX_STARS, Math.round(stars)));

  return (
    <div className="carousel-card">
      <img src={image} alt={`Foto de perfil de ${name}`} />
      <span className="testimony">
        <p>{testimony}</p>
      </span>
      <span className="rating" aria-label={`Avaliação: ${filledStars} de ${MAX_STARS} estrelas`}>
        {Array.from({ length: MAX_STARS }, (_, index) =>
          index < filledStars ? (
            <img key={index} src={Star} alt="" width={22} height={20} />
          ) : (
            <img key={index} src={StarOuter} alt="" width={22} height={20} />
          )
        )}
      </span>
      <span className="names">
        <p>{name}</p>
        <p>{role}</p>
      </span>
    </div>
  );
}
