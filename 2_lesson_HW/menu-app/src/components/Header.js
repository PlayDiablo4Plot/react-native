import { Text, View } from 'react-native';

export default function Header({ title, subtitle }) {
  return (
    <View style={{ marginBottom: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold' }}>{title}</Text>
      <Text style={{ fontSize: 16 }}>{subtitle}</Text>
    </View>
  );
}