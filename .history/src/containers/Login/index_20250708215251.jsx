import Logo from '../../assets/Logo.svg';
import { Container, LeftContainer,RightContainer,InputContainer, } from './styles';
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
            <inputContainer>
              <label>Email</label>
              <input type="email" />
            </inputContainer>

            <inputContainer>
              <label>"Senha"</label>
              <input type="password" />
            </inputContainer>
                    <link>Esqueci minha Senha</link>
                    <button type="submit">Entrar</button>
                </form>
                <link>Nao possui conta? Clique aqui.</link>
        </RightContainer>
      </Container>
    );
    }