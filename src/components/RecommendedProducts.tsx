import { useQuery } from '@tanstack/react-query';
import { getRecommendedProducts } from '../services/products';

function RecommendedProducts() {
    const { data: products, isLoading, error } = useQuery({
        queryKey: ["products"],
        queryFn: getRecommendedProducts,
    });

    if (isLoading) {
        return <span>Loading personalized recommendations ...</span>
    }

    if (error) {
        return <span>Something went wrong while loading personalized recommendations.</span>
    }

    return <div className='container'>
        <h3>Personalized Recommendations</h3>
        <ul>
            {products?.map(product => (
                <li key={product.id}>
                    {product.name}
                </li>
            ))}
        </ul>
    </div>
}

export default RecommendedProducts;