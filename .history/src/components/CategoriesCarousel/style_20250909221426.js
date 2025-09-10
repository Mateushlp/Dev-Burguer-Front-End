import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Container =  styled.div`
    .carousel-item {
        padding-right: 40px;
    }
    padding-left: 30px;

    .react-multiple-carousel__arrow--left {
        left: 15px;
        top: 10px;
    }

    .react-multiple-carousel__arrow--right {
        
        top: 10px;
    }

`

//export const CategoryImg =  styled.img``

export const Title =  styled.h2`
    font-size: 32px;
    font-weight: 800;
    color: #9758a6;
    padding-bottom: 12px;
    position: relative;
    text-align: center;
    margin-bottom: 40px;
    margin-top: 20px;


    &::after {
        content: "";
        position: absolute;
        bottom: 0;
        width: 56px;
        height: 4px;
        background-color: #9758a6;
        left: calc(50% - 28px);
    }
`

export const ContainerItems = styled.div`
  position: relative;
  border-radius: 20px;
  width: 100%;
  height: 250px;
  overflow: hidden;

  /* imagem de fundo */
  background-image: url(${(props) => props.$imageUrl});
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;

  display: flex;
  align-items: center;
  justify-content: center;

  /* overlay escuro */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.4);
    z-index: 0;
  }

  /* botão acima do overlay */
  > a {
    position: relative;
    z-index: 1;
  }
`;

export const CategoryButton = styled(Link)`
    color: #ffffff;
    background-color: rgba(0,0,0,0.5);
    padding: 10px 30px;
    border-radius: 30px;
    font-size: 22.5px;
    font-weight: 500;
    margin-top: 50px;
    text-decoration: none;

    &:hover {
        background-color: #9758a6;
    }
`
