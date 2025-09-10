import axios from 'axios';

export const api = axios.create({
    baseURL: 'https://devburguer-api.onrender.com',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
    });