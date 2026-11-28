import type { ReactNode } from "react";
import "../styles/buttons.css";

interface IButtonProps {
  text: string;
  secondary?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
}

export default function Button({ text, secondary, type = "button", disabled, icon, onClick }: IButtonProps) {
  return (
    <button
      type={type}
      className={secondary ? "btn-secondary" : "btn-primary"}
      disabled={disabled}
      onClick={onClick}
    >
      {text}
      {icon}
    </button>
  );
}
