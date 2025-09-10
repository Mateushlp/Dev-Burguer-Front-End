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
            Olá, seja bem vindo ao <span>Dev Burguer!</span> Acesse com seu <span> Login e senha.</span>
                </title>
                <form>
                    <inputContainer>
                        <label>Email</label>
                        <input type="email"/>
                    </inputContainer>


                    <inputContainer></inputContainer>
                        <label>"Senha"</label>
                        type="password"
                    </inputContainer>
                    </form>
        </RightContainer>
      </Container>  
    );
    }