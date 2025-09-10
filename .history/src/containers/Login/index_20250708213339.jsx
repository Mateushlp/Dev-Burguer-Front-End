import { Container } from './styles';
import Logo from '../../assets/images/logo.svg';

export function Login() {
    return (
        <Container>
            <LeftContainer>
                <img src={Logo} alt="Devbur" />
            </LeftContainer>
        </Container>
    );
    }