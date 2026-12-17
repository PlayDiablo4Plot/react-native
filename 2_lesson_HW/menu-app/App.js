import { ScrollView, Text } from 'react-native';
import Header from './src/components/Header';
import MenuItem from './src/components/MenuItem';

export default function App() {
  const menu = [
    { id: 1, name: 'Капучино', price: 1200, description: 'Эспрессо и молочная пенка' },
    { id: 2, name: 'Латте', price: 1300, description: 'Больше молока, мягкий вкус' },
    { id: 3, name: 'Американо', price: 900, description: 'Эспрессо и горячая вода' },
    { id: 4, name: 'Какао', price: 1100, description: 'Для тех, кто не пьёт кофе' },
    { id: 5, name: 'Круассан', price: 800, description: 'Свежая выпечка' },
  ];

  return (
    <ScrollView style={{ padding: 20, paddingTop: 60 }}>
      <Header title="Кофейня «Утро»" subtitle="Меню на сегодня" />

      {menu.map((item) => (
        <MenuItem
          key={item.id}
          name={item.name}
          price={item.price}
          description={item.description}
        />
      ))}

      <Text style={{ fontSize: 16 }}>Всего позиций: {menu.length}</Text>
    </ScrollView>
  );
}