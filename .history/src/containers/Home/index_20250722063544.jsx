import {Banner, Container, Content } from './styles'

export function Home() {
    return (
      <main>
        <banner>
          <h1>Bem-vindo!</h1>
        </banner>
        <Container>
          <Content>
            <div>Carrosel Categorias</div>
            <div>Carrosel Produtos</div>
          </Content>
        </Container>
      </main>
    );
}