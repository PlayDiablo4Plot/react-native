import { Pressable, Text, View } from 'react-native';

export default function ProductItem({ name, quantity, onDelete }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}>
      <Text style={{ flex: 1, fontSize: 18 }}>
        {name} — {quantity} шт.
      </Text>
      <Pressable onPress={onDelete}>
        <Text style={{ color: 'red' }}>Удалить</Text>
      </Pressable>
    </View>
  );
}