// DESAFIO (Parte Quatro): componente Card reutilizável da seção Soluções.
// Ícone, título e texto chegam por parâmetro (props).
interface ICardProps {
  icon: string;
  iconAlt: string;
  title: string;
  description: string;
}

export default function Card({ icon, iconAlt, title, description }: ICardProps) {
  return (
    <div className="card">
      <span>
        <img src={icon} alt={iconAlt} width={64} height={64} />
      </span>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        <hr />
      </div>
    </div>
  );
}
