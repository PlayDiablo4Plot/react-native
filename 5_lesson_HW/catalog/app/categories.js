import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import ErrorView from "../src/components/ErrorView";

export default function CategoriesScreen() {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const loadCategories = async () => {
        setError(null)
        try {
            const response = await fetch('https://dummyjson.com/products/category-list')
            if (!response.ok) {
                throw new Error('Сервер ответил ошибкой ' + response.status)
            }
            const data = await response.json()
            setCategories(data)
            console.log(data)
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadCategories()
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
                    loadCategories()
                }}
            />
        )
    }

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <FlatList
                data={categories}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                    <Pressable
                        style={style.row}
                        onPress={() => router.push(`/category/${item}`)}
                    >
                        <Text style={style.text}>{item}</Text>
                    </Pressable>
                )}
            />
        </View>
    )
}

const style = StyleSheet.create({
    row: { paddingVertical: 12, borderBottomWidth: 1, borderColor: '#ddd' },
    text: { fontSize: 16 },
})