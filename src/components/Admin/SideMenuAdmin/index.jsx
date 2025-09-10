import React from "react";
import { Container, ItemContainer, ListLinkss, Logout, Arrows } from "./styles";
import { listLinks } from "./menu-List";
import Exit from "../../../assets/exit.png";
import { useUser } from "../../../hooks/UserContext";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import Arrow from "../../../assets/arrow.png";

export function SideMenuAdmin({ path }) {
  const { logout } = useUser();
  const navigate = useNavigate();

  function logouting() {
    logout();
    navigate("/");
  }

  // Função para navegar para o link do item
  function mudarParaListaProduto(id) {
    const lista = listLinks.find((item) => item.id === id);
    if (lista) {
      navigate(lista.link);
    }
  }

  return (
    <Container>
      {listLinks.map((lista) => (
        <ItemContainer
          key={lista.id}
          $isActive={path === lista.link} // ⚡ prop transitória
          onClick={() => mudarParaListaProduto(lista.id)}
        >
          <img src={lista.icon} alt="imagen" className="icon" />
          <ListLinkss to={lista.link}> {lista.label} </ListLinkss>
          {lista.hasArrow && <Arrows src={Arrow} />}
        </ItemContainer>
      ))}

      <Logout onClick={logouting}>
        <img src={Exit} alt="Sair" /> Sair
      </Logout>
    </Container>
  );
}

SideMenuAdmin.propTypes = {
  path: PropTypes.string,
};
