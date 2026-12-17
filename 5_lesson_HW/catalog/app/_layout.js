import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Каталог' }} />
            <Stack.Screen name="products/[id]" options={{ title: 'Товар' }} />
            <Stack.Screen name="categories" options={{ title: 'Категории' }} />
            <Stack.Screen name="category/[slug]" options={{ title: 'Категория' }} />
        </Stack>
    )
}