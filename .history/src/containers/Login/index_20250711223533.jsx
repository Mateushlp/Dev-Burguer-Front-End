import { Button } from '../../components/Button';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { api } from '../../services/api';

import Logo from '../../assets/Logo.svg';
import {
  Container,
  LeftContainer,
  RightContainer,
  Title,
  Form,
  InputContainer,
} from './styles';

export function Login() {

  const schema = yup
    .object({
      email: yup.string().email('digite um e-mail valido').required('o e-mail é obrigatório'),
      password: yup.string().min(8, 'A senha deve ter no minimo 8 caracteres').required('a senha é obrigatória'),
    })
    .required();


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    const response = api.post('/session', {
      email: data.email,
      password: data.password,
    });
console.log(response);
    // Aqui você pode adicionar lógica para lidar com a resposta, como redirecionar o usuário ou exibir uma mensagem de erro
  };



  return (
    <Container>
      <LeftContainer>
        <img src={Logo} alt="logo-devburguer" />
      </LeftContainer>

      <RightContainer>
        <Title>
          Olá, seja bem vindo ao <span>Dev Burguer! </span>
          <br></br>
          Acesse com seu
          <span> Login e senha.</span>
        </Title>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <InputContainer>
            <label>Email</label>
            <input type="email" {...register('email')} />
            <p>{ errors.email?.message}</p>
          </InputContainer>
         
          <InputContainer>
            <label>Senha</label>
            <input type="password" {...register('password')} />
            <p>{errors.password?.message}</p>
            
          </InputContainer>
          Esqueci minha Senha
          <Button type="submit">Entrar</Button>
        </Form>

        <p>
          Não possui conta? <a>Clique aqui.</a>
        </p>
      </RightContainer>
    </Container>
  );
}
