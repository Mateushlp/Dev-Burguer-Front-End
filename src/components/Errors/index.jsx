import React from "react";
import PropTypes from "prop-types";
import { ErrosContainer } from "./styles";

export function Erros({ children }) {
  return <ErrosContainer>{children}</ErrosContainer>;
}

Erros.propTypes = {
  children: PropTypes.oneOfType([PropTypes.string, PropTypes.node]).isRequired,
};
