import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';

type DetailProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ navigation, route }: DetailProps) {
  const { homestay } = route.params;
  const distance = distanceKm(homestay, SCHOOL).toLocaleString('vi-VN', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={styles.name}>{homestay.name}</Text>
      <Text style={styles.area}>{homestay.area}</Text>
      <Text style={styles.price}>{homestay.price.toLocaleString('vi-VN')} đ</Text>
      <Text style={styles.distance}>Cách Trường Đại học Đồng Tháp: {distance} km</Text>
      <Text style={styles.desc}>{homestay.desc}</Text>

      <Pressable
        style={styles.bookBtn}
        onPress={() => navigation.navigate('Booking', { homestay })}
      >
        <Text style={styles.bookBtnText}>Đặt phòng</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: space.lg, gap: space.sm },
  name: { fontSize: 28, fontWeight: '700', color: colors.ink },
  area: { fontSize: 16, color: colors.mute },
  price: { fontSize: 18, color: colors.brand, fontWeight: '600' },
  distance: { fontSize: 16, color: colors.mute },
  desc: { fontSize: 16, lineHeight: 24, color: colors.ink, marginTop: space.sm },
  bookBtn: {
    marginTop: space.lg,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    alignItems: 'center',
  },
  bookBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});