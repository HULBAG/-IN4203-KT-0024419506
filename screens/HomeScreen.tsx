import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import HomestayCard from '../components/HomestayCard';
import { fetchHomestays } from '../services/api';
import { colors, radius, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

function isQuietHomestay(item: Homestay): boolean {
  const text = `${item.name} ${item.area} ${item.desc}`.toLowerCase();
  return (
    text.includes('yên tĩnh') ||
    text.includes(' yên ') ||
    text.includes('học') ||
    text.includes('gần trường') ||
    item.price <= 350000
  );
}

export default function HomeScreen({ navigation }: HomeProps) {
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [quietOnly, setQuietOnly] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    fetchHomestays()
      .then((data) => {
        if (active) setHomestays(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredHomestays = useMemo(() => {
    const q = query.trim().toLowerCase();
    return homestays.filter((item) => {
      const matchName = !q || item.name.toLowerCase().includes(q);
      const matchQuiet = !quietOnly || isQuietHomestay(item);
      return matchName && matchQuiet;
    });
  }, [homestays, query, quietOnly]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const handleShakePick = () => {
    const pool = filteredHomestays.length > 0 ? filteredHomestays : homestays;
    if (pool.length === 0) return;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    navigation.navigate('Detail', { homestay: picked });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Tìm theo tên homestay..."
        placeholderTextColor={colors.mute}
        value={query}
        onChangeText={setQuery}
      />

      <View style={styles.toolbar}>
        <Pressable
          style={[styles.chip, quietOnly && styles.chipActive]}
          onPress={() => setQuietOnly((prev) => !prev)}
        >
          <Text style={[styles.chipText, quietOnly && styles.chipTextActive]}>
            {quietOnly ? '✓ Giờ học êm' : 'Giờ học êm'}
          </Text>
        </Pressable>

        <Pressable style={styles.shakeBtn} onPress={handleShakePick}>
          <Text style={styles.shakeText}>Lắc đổi gu</Text>
        </Pressable>
      </View>

      <FlatList
        data={filteredHomestays}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <HomestayCard
            homestay={item}
            favorite={favorites.includes(item.id)}
            onLongPress={() => toggleFavorite(item.id)}
            onPress={() => navigation.navigate('Detail', { homestay: item })}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy</Text>}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: space.md, gap: space.md, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  search: {
    padding: 12,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    color: colors.ink,
    fontSize: 16,
  },
  toolbar: { flexDirection: 'row', gap: space.sm },
  chip: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.mute,
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: colors.brand,
    borderColor: colors.brand,
  },
  chipText: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  chipTextActive: { color: '#fff' },
  shakeBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radius.card,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shakeText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  list: { gap: space.md },
  empty: { textAlign: 'center', color: colors.mute, marginTop: 40, fontSize: 16 },
});