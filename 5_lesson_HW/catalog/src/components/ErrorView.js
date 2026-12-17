import { Pressable, StyleSheet, Text, View } from "react-native";

export default function ErrorView({ message, onRetry }) {
    return (
        <View style={style.box}>
            <Text>Не удалось загрузить</Text>
            <Text>{message}</Text>
            {onRetry && (
                <Pressable style={style.button} onPress={onRetry}>
                    <Text>Повторить</Text>
                </Pressable>
            )}
        </View>
    )
}

const style = StyleSheet.create({
    box: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16 },
    button: { padding: 12, borderWidth: 1, borderRadius: 8 },
})