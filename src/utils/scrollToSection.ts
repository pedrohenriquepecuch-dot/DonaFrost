// Rola a página suavemente até a seção com o id informado (ex.: "pricing")
export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
