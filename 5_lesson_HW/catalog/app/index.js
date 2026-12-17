import { Link, router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, View } from "react-native";
import ProductCard from "../src/components/ProductCard";
import ErrorView from "../src/components/ErrorView";

export default function CatalogScreen() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const loadProducts = async () => {
        setError(null)
        try {
            const response = await fetch('https://dummyjson.com/products?limit=20')
            if (!response.ok) {
                throw new Error('Сервер ответил ошибкой ' + response.status)
            }
            const data = await response.json()
            setProducts(data.products)
            console.log(data.products)
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadProducts()
    }, [])

    if (loading) {
        return <ActivityIndicator style={{ flex: 1 }} size="large" />
    }

    if (error) {
        return (
            <ErrorView
                message={error.message}
                onRetry={() => {
                    setLoading(true)
                    loadProducts()
                }}
            />
        )
    }

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Link href="/categories" style={{ fontSize: 16, color: 'blue', marginBottom: 12 }}>
                Все категории
            </Link>
            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <ProductCard
                        product={item}
                        onPress={() => router.push(`/products/${item.id}`)}
                    />
                )}
            />
        </View>
    )
}