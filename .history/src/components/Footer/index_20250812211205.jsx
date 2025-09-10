import React from "react";
import { Container } from "./styles";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Container as="footer">
      <p>
        Desenvolvido por Mateus  dHenrique {currentYear} - Todos os direitos
        reservados.
      </p>
    </Container>
  );
}
