import styled from 'styled-components';

export const Container = styled.section`
  padding: 40px 20px;
`;

export const Title = styled.h2`
  font-size: 24px;
  margin-bottom: 20px;
`;

export const ContainerItems = styled.div`
  background-image: url(${(props) => props.$imageUrl});
  background-size: cover;
  background-position: center;
  width: 200px;
  height: 150px;
  border-radius: 12px;
  display: flex;
  align-items: flex-end;
  padding: 10px;
  color: white;
  font-weight: bold;
  font-size: 18px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`;
