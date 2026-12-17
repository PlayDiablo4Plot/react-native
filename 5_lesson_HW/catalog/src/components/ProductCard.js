import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function ProductCard({ product, onPress }) {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [style.card, pressed && style.pressed]}
        >
            <Image source={{ uri: product.thumbnail }} style={style.image} />
            <View style={style.info}>
                <Text numberOfLines={2}>{product.title}</Text>
                <Text>{product.price}</Text>
                <Text>{product.rating}</Text>
            </View>
        </Pressable>
    )
}

const style = StyleSheet.create({
    card: { flexDirection: 'row', gap: 12, padding: 12, backgroundColor: '#FFFFFF', borderRadius: 12 },
    pressed: { opacity: 0.6 },
    image: { width: 82, height: 82, borderRadius: 8, backgroundColor: '#CCCCCC' },
    info: { flex: 1 },
})