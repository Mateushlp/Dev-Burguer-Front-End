import React from 'react';
import { createBrowserRouter } from 'react-router-dom';



import { Login } from '../containers/Login';
import { Register } from '../containers/Register';
import { Home } from '../containers/Home';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: <Home />, // rota inicial
  },

  {
    path: "/Home",
    element: <Home />,
  },

  {
    path: "/cadastro",
    element: <Register />,
  },

  {
    path: "/pedidos",
    element: <Pedidos />, // sua página Pedidos
    errorElement: <ErrorPage />,
  },
]);