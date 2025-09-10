import Logo from '../../assets/Logo.svg';
import { Container, LeftContainer,RightContainer,Titlle,Form,InputContainer,Link,Button } from './styles.js';
export function Login() {
    return (
      <Container>
        <LeftContainer>
          <img src={Logo} alt="logo-devburguer" />
        </LeftContainer>

        <RightContainer>
          <title>
            Olá, seja bem vindo ao <span>Dev Burguer!</span> Acesse com seu{' '}
            <span> Login e senha.</span>
          </title>
          <form>
            <InputContainer>
              <label>Email</label>
              <input type="email" />
            </InputContainer>

            <InputContainer>
              <label>"Senha"</label>
              <input type="password" />
            </InputContainer>
                    <link>Esqueci minha Senha</link>
                    <button type="submit">Entrar</button>
                </form>
                <link>Nao possui conta? Clique aqui.</link>
        </RightContainer>
      </Container>
    );
    }