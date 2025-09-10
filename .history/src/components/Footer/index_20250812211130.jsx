const developerName = "Mateus Henrique";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Container>
      <p>
        Desenvolvido por {developerName} © {currentYear} - Todos os direitos
        reservados.
      </p>
    </Container>
  );
}
