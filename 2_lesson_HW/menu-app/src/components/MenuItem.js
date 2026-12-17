import { Text, View } from 'react-native';

export default function MenuItem({ name, price, description }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
        {name} — {price} ₸
      </Text>
      <Text style={{ fontSize: 16 }}>{description}</Text>
    </View>
  );
}