import { useState } from 'react';
import { FlatList, Pressable, Text, TextInput, View } from 'react-native';
import ProductItem from './src/components/ProductItem';

export default function App() {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [products, setProducts] = useState([]);

  const addProduct = () => {
    if (name.trim() === '' || quantity === '') return;
    setProducts([...products, { id: Date.now().toString(), name: name.trim(), quantity: quantity }]);
    setName('');
    setQuantity('');
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <View style={{ flex: 1, padding: 20, paddingTop: 60 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Список покупок</Text>

      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Что купить?"
        style={{ borderWidth: 1, padding: 10, marginTop: 12 }}
      />
      <TextInput
        value={quantity}
        onChangeText={setQuantity}
        placeholder="Сколько штук?"
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginTop: 12 }}
      />
      <Pressable onPress={addProduct} style={{ marginVertical: 12 }}>
        <Text style={{ fontSize: 18, color: 'blue' }}>Добавить в список</Text>
      </Pressable>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductItem
            name={item.name}
            quantity={item.quantity}
            onDelete={() => deleteProduct(item.id)}
          />
        )}
        ListEmptyComponent={<Text>Список пуст</Text>}
      />

      <Text style={{ fontSize: 16, marginTop: 12 }}>Всего товаров: {products.length}</Text>
    </View>
  );
}