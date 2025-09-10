import {Banner, Container, Content } from './styles'

export function Home() {
    return (
      <main>
        <Banneranner>
          <h1>Bem-vindo!</h1>
        </Banneranner>
        <Container>
          <Content>
            <div>Carrosel Categorias</div>
            <div>Carrosel Produtos</div>
          </Content>
        </Container>
      </main>
    );
}