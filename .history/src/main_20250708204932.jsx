import React from 'react'
import ReactDOM from 'react-dom/client'
import { Login } from './containers/Login'
import GlobalStyles from './styles/globalStyles'



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <h1>Ola Projeto!</h1>
    <Login />
  </React.StrictMode>,
)
