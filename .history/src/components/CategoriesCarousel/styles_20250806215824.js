import styled from 'styled-components';

export const Container = styled.section`
  padding: 40px 20px;
`;

export const Title = styled.h2`
  font-size: 24px;
  margin-bottom: 20px;
`;

export const ContainerItems = styled.div`
  background: url('${(props) => props.$imageUrl}') no-repeat center center;
  background-size: cover;
  border-radius: 20px;

  display: flex;
  align-items: center;
  justify-content: center; /* para centralizar o texto */
  padding: 20px 10px;
  width: 100%;
  height: 250px;

  p {
    color: #fff;
    background-color: rgba(0, 0, 0, 0.5);
    padding: 10px 30px;
    border-radius: 30px;
    font-size: 22.5px;
    font-weight: bold;
    margin-top: 50px;
  }
`;
