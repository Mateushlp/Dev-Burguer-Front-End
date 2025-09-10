import React, { useEffect, useState } from "react";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import { Container, Title } from "./style";
import { api } from "../../services/api";
import { CardProduct } from "../CardProduct";
import { formatPrice } from "../../utils/formatPrice";

export function OffersCarousel() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const { data } = await api.get("/products");

      console.log("Produtos recebidos da API:", data); // 👀 conferindo dados

     const onlyOffers = data
       .filter((product) => product.price <= 900) // ex: produtos com preço menor ou igual a 30,00
       .map((product) => ({
         currencyValue: formatPrice(product.price || 0),
         ...product,
       }));

      console.log("Produtos filtrados (apenas ofertas):", onlyOffers);

      setOffers(onlyOffers);
    }
    loadProducts();
  }, []);

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 4,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1280 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1280, min: 690 },
      items: 3,
    },
    mobile: {
      breakpoint: { max: 690, min: 0 },
      items: 2,
    },
  };

  return (
    <Container>
      <Title> PROMOÇÃO DO DIA: R$ 9,99! </Title>

      <Carousel
        responsive={responsive}
        infinite={true}
        partialVisible={false}
        itemClass="carousel-item"
      >
        {offers.map((product) => (
          <CardProduct key={product.id} product={product} />
        ))}
      </Carousel>
    </Container>
  );
}
