import PropTypes from 'prop-types';
import { ContainerButton } from './style';

export function Button({ children }) {
    return <ContainerButton>{ children }</ContainerButton>;
}

export default Button;