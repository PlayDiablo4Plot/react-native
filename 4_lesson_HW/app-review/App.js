import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const initialForm = {
  name: '',
  email: '',
  review: '',
  rating: 0,
  device: null,
  contact: false,
};

const stars = [1, 2, 3, 4, 5];
const ratingLabels = ['', 'Ужасно', 'Плохо', 'Нормально', 'Хорошо', 'Отлично'];
const devices = ['Android', 'iPhone'];

const validate = (values) => {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Имя должно быть минимум 2 символа';
  }
  if (values.rating === 0) {
    errors.rating = 'Поставьте оценку';
  }

  const minLength = values.rating === 1 || values.rating === 2 ? 50 : 20;
  if (values.review.trim().length < minLength) {
    errors.review = `Отзыв должен быть минимум ${minLength} символов`;
  }

  if (values.contact && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email = 'Введите email в формате user1@mail.ru';
  }

  return errors;
};

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [result, setResult] = useState(null);
  const reviewRef = useRef(null);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async () => {
    Keyboard.dismiss();
    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    setServerError('');
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        throw new Error('Сервер ответил ошибкой ' + response.status);
      }
      const data = await response.json();
      console.log(data);
      setResult(data);
    } catch (error) {
      setServerError('Не удалось отправить отзыв. Попробуйте ещё раз.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
          >
            {result ? (
              <View>
                <Text style={styles.title}>Спасибо за отзыв!</Text>
                <Text style={styles.label}>Номер отзыва: {result.id}</Text>
                <View style={styles.stars}>
                  {stars.map((star) => (
                    <Text
                      key={star}
                      style={[styles.star, star <= form.rating && styles.starActive]}
                    >
                      ★
                    </Text>
                  ))}
                </View>
              </View>
            ) : (
              <View>
                <Text style={styles.title}>Оцените приложение</Text>

                {/* Задание 2: оценка звёздами */}
                <View style={styles.stars}>
                  {stars.map((star) => (
                    <Pressable key={star} onPress={() => handleChange('rating', star)}>
                      <Text style={[styles.star, star <= form.rating && styles.starActive]}>
                        ★
                      </Text>
                    </Pressable>
                  ))}
                  <Text style={styles.ratingLabel}>{ratingLabels[form.rating]}</Text>
                </View>
                {errors.rating && <Text style={styles.error}>{errors.rating}</Text>}

                {/* Задание 1: поля формы */}
                <Text style={styles.label}>Имя</Text>
                <TextInput
                  style={[styles.input, errors.name && styles.inputError]}
                  value={form.name}
                  onChangeText={(text) => handleChange('name', text)}
                  placeholder="Например, user1"
                  returnKeyType="next"
                  onSubmitEditing={() => reviewRef.current?.focus()}
                />
                {errors.name && <Text style={styles.error}>{errors.name}</Text>}

                <Text style={styles.label}>Ваш отзыв</Text>
                <TextInput
                  ref={reviewRef}
                  style={[styles.input, styles.textarea, errors.review && styles.inputError]}
                  value={form.review}
                  onChangeText={(text) => handleChange('review', text)}
                  placeholder="Что понравилось, а что нет?"
                  multiline
                  maxLength={300}
                />
                <Text style={styles.counter}>{form.review.length} / 300</Text>
                {errors.review && <Text style={styles.error}>{errors.review}</Text>}

                {/* Задание 3: устройство и согласие */}
                <Text style={styles.label}>Ваше устройство</Text>
                <View style={styles.row}>
                  {devices.map((device) => (
                    <Pressable
                      key={device}
                      style={[styles.option, form.device === device && styles.optionActive]}
                      onPress={() => handleChange('device', device)}
                    >
                      <Text>{device}</Text>
                    </Pressable>
                  ))}
                </View>

                <View style={styles.row}>
                  <Text>Можно связаться со мной по email</Text>
                  <Switch
                    value={form.contact}
                    onValueChange={(value) => handleChange('contact', value)}
                  />
                </View>

                {form.contact && (
                  <View>
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                      style={[styles.input, errors.email && styles.inputError]}
                      value={form.email}
                      onChangeText={(text) => handleChange('email', text)}
                      placeholder="Email"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                    {errors.email && <Text style={styles.error}>{errors.email}</Text>}
                  </View>
                )}

                {/* Задание 6: отправка */}
                {serverError !== '' && <Text style={styles.error}>{serverError}</Text>}

                <Pressable
                  style={[styles.button, loading && styles.buttonDisabled]}
                  onPress={handleSubmit}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text style={styles.buttonText}>Отправить отзыв</Text>
                  )}
                </Pressable>
              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 16, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  textarea: { height: 120, textAlignVertical: 'top' },
  counter: { fontSize: 13, color: '#888', marginTop: -8, marginBottom: 12 },
  inputError: { borderColor: '#e53935' },
  error: { color: '#e53935', fontSize: 13, marginTop: -8, marginBottom: 12 },
  stars: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  star: { fontSize: 36, color: '#ccc', marginRight: 4 },
  starActive: { color: '#f5a623' },
  ratingLabel: { fontSize: 16, marginLeft: 8 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  option: {
    flex: 1,
    padding: 10,
    marginHorizontal: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
  },
  optionActive: { backgroundColor: '#ddd' },
  button: {
    backgroundColor: '#1e88e5',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});