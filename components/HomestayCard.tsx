import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import type { Homestay } from '../types';

interface HomestayCardProps {
  homestay: Homestay;
  onPress: () => void;
  favorite?: boolean;
  onLongPress?: () => void;
}
// TODO 2: lay the card out as a row
// TODO 8: show the heart on marked cards
export default function HomestayCard({
  homestay,
  onPress,
  favorite = false,
  onLongPress,
}: HomestayCardProps) {
  const initial = homestay.name.trim().charAt(0).toUpperCase();
  const formattedPrice = `${homestay.price.toLocaleString('vi-VN')} đ`;

  return (
    <Pressable style={styles.card} onPress={onPress} onLongPress={onLongPress}>
      <View style={styles.badgeBox}>
        <Text style={styles.badgeText}>{initial}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {homestay.name}
        </Text>
        <Text style={styles.area} numberOfLines={1}>
          {homestay.area}
        </Text>
      </View>

      <View style={styles.rightCol}>
        {favorite ? <Text style={styles.heart}>♥</Text> : null}
        <Text style={styles.price}>{formattedPrice}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  badgeBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand,
  },
  badgeText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.ink,
  },
  area: {
    fontSize: 13,
    color: colors.mute,
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  heart: {
    fontSize: 16,
    color: '#e11d48',
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
  },
});