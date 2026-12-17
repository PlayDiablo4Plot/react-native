import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from "react-native";
import ErrorView from "../../src/components/ErrorView";

export default function ProductScreen() {
    const { id } = useLocalSearchParams()
    const [product, setProduct] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    const loadProduct = async () => {
        setError(null)
        try {
            const response = await fetch(`https://dummyjson.com/products/${id}`)
            if (!response.ok) {
                throw new Error('Товар не найден')
            }
            const data = await response.json()
            setProduct(data)
            console.log(data)
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadProduct()
    }, [id])

    if (loading) {
        return <ActivityIndicator style={{ flex: 1 }} size="large" />
    }

    if (error) {
        return (
            <ErrorView
                message={error.message}
                onRetry={() => {
                    setLoading(true)
                    loadProduct()
                }}
            />
        )
    }

    return (
        <ScrollView>
            <Image source={{ uri: product.thumbnail }} style={style.image} />
            <View style={style.content}>
                <Text style={style.title}>{product.title}</Text>
                <Text>{product.price}</Text>
                <Text>{product.meta?.barcode}</Text>
                <Text>{product.description}</Text>

                <Text style={style.reviewsTitle}>Отзывы</Text>
                {product.reviews.map((review, index) => (
                    <View key={index} style={style.review}>
                        <Text style={style.reviewName}>{review.reviewerName}</Text>
                        <Text>Оценка: {review.rating}</Text>
                        <Text>{review.comment}</Text>
                    </View>
                ))}
            </View>
        </ScrollView>
    )
}

const style = StyleSheet.create({
    image: { width: '100%', height: 300 },
    content: { padding: 16 },
    title: { fontSize: 20, fontWeight: 'bold' },
    reviewsTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 16 },
    review: { paddingVertical: 8, borderBottomWidth: 1, borderColor: '#ddd' },
    reviewName: { fontWeight: 'bold' },
})