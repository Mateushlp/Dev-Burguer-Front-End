import { Container } from './styles';
import Logo from '../../assets/images/logo.svg';

export function Login() {
    return (
      <Container>
        <LeftContainer>
          <img src={Logo} alt="logo-devburguer" />
        </LeftContainer>

        <RightContainer>
          <title>
            Olá, seja bem vindo ao <span>Dev Burguer!</span> Acesse com seu Login e senha. <span></span>DevClube</span>
          </title>
        </RightContainer>
      </Container>
    );
    }