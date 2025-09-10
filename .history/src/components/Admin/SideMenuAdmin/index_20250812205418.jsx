import React from "react";
import {
  Container,
  ItemContainer,
  ListLinkss,
  Logout,
  Icon,
  Arrows,
} from "./styles";
import { listLinks } from "./menu-List";
import Logo1 from "../../../assets/Logo1.svg"; // descomentei e confirme o caminho
import Exit from "../../../assets/exit.png";
import { useUser } from "../../../hooks/UserContext";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

export function SideMenuAdmin({ path }) {
  const { logout } = useUser();
  const navigate = useNavigate();

  function logouting() {
    logout();
    navigate("/");
  }

  function mudarParaListaProduto(id) {
    // Por enquanto só log no console, você pode mudar depois para navegar ou outra ação
    console.log("Produto selecionado:", id);
  }

  return (
    <Container>
      <Icon src={Logo1} alt="Logo" />
      {listLinks.map((lista) => (
        <ItemContainer
          key={lista.id}
          isActive={path === lista.link}
          onClick={() => mudarParaListaProduto(lista.id)}
        >
          <img src={lista.icon} alt="ícone" className="icon" />
          <ListLinkss to={lista.link}> {lista.label} </ListLinkss>
          {lista.hasArrow && <Arrows src={lista.Arrow} />}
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
