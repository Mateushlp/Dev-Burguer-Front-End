import { Button } from '../../components/Button';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { api } from '../../services/api';
import { toast } from 'react-toastify';


import Logo from '../../assets/Logo.svg';
import {
  Container,
  LeftContainer,
  RightContainer,
  Title,
  Form,
  InputContainer,
  Link,
} from './styles';

export function Register() {

  const schema = yup
    .object({
      name: yup
        .string()
        .required('O nome é obrigatório'),
      email: yup
        .string()
        .email('digite um e-mail valido')
        .required('o e-mail é obrigatório'),
      confirmEmail: yup
        .string()
        .email('digite um e-mail valido')
        .oneOf([yup.ref('email'), null], 'Os e-mails devem ser iguais')
        .required('A confirmação de e-mail é obrigatória'),
      password: yup
        .string()
        .min(8, 'A senha deve ter no minimo 8 caracteres')
        .required('a senha é obrigatória'),
      confirmPassword: yup
        .string()
        .oneOf([yup.ref('password'), null], 'As senhas devem ser iguais')
        .required('A confirmação de senha é obrigatória'),
    })
    .required();


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const { status } = await api.post('/users', {
        name: data.name,
        email: data.email,
        password: data.password,
      },
        {
          validateStatus: () => true,
        },
      );

      if (status === 201) {
        toast.success('Cadastro realizado com sucesso!');
      } else if (status === 400) {
        toast.error('Erro ao cadastrar, verifique os dados informados.');
      } else if (status === 409) {
        toast.error('E-mail já cadastrado.');
        console.log(status);
      }
    } catch (error) {
      console.error(error);
      toast.error('Erro ao cadastrar, tente novamente mais tarde.');
    }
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
            <label>Nome</label>
            <input type="text" {...register('name')} />
            <p>{errors.name?.message}</p>
          </InputContainer>

          <InputContainer>
            <label>Email</label>
            <input type="email" {...register('email')} />
            <p>{errors.email?.message}</p>
          </InputContainer>

          <InputContainer>
            <label>Confirme seu Email</label>
            <input type="email" {...register('confirmEmail')} />
            <p>{errors.confirmEmail?.message}</p>
          </InputContainer>
       
          <InputContainer>
            <label>Senha</label>
            <input type="password" {...register('password')} />
            <p>{errors.password?.message}</p>
          </InputContainer>
          <InputContainer>
            <label>Confirme sua Senha</label>
            <input type="password" {...register('confirmPassword')} />
            <p>{errors.confirmPassword?.message}</p>
          </InputContainer>
          <Button type="submit">Cadastrar</Button>
        </Form>

        <p>
          Já possui conta? <Link to="/login">Clique aqui.</Link>
        </p>
      </RightContainer>
    </Container>
  );
}