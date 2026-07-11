import { supabase } from '../libs/supabase';

export async function getProducts() {
    const { data, error } = await supabase
        .from("products")
        .select('*');

    if (error) {
        throw error;
    }

    return data;
}

export async function getRecommendedProducts() {
    const { data, error } = await supabase
        .from("products")
        .select('*')
        .eq('is_recommended', true);

    if (error) {
        throw error;
    }

    return data;
}