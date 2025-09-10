import React from "react";
import PropTypes from "prop-types";
import { CardImage, Container } from "./styles";
import { CartButton } from "../CartButton";
import { useCart } from "../../hooks/CartContext";

export function CardProduct({ product }) {
  const { putProductInCart } = useCart();

  return (
    <Container>
      <CardImage
        src={product.url || product.image || product.path || "/placeholder.png"}
        alt={product.name}
      />
      <div>
        <p>{product.name}</p>
        <strong>{product.currencyValue}</strong>
      </div>
      <CartButton onClick={() => putProductInCart(product)} />
    </Container>
  );
}

CardProduct.propTypes = {
  product: PropTypes.shape({
    name: PropTypes.string.isRequired,
    currencyValue: PropTypes.string.isRequired,
    url: PropTypes.string,
    image: PropTypes.string,
    path: PropTypes.string,
  }),
};