import { useEffect, useState } from 'react';
import api from '../../services/api'


export function CategoryCarousel() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {

        async function loadCategories() {
            const response = await api.get('/categories');
            console.log(response)
        }
            
    }, []);

    return (
        <div>
            <h1>ok</h1>
        </div>
    );
}