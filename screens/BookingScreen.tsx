import { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type BookingProps = NativeStackScreenProps<RootStackParamList, 'Booking'>;

type QuantityControlProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
};

function QuantityControl({ label, value, onChange }: QuantityControlProps) {
  return (
    <View style={styles.quantityRow}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.quantityControls}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Giảm ${label.toLowerCase()}`}
          disabled={value <= 1}
          style={[styles.quantityButton, value <= 1 && styles.quantityButtonDisabled]}
          onPress={() => onChange(Math.max(1, value - 1))}
        >
          <Text style={styles.quantityButtonText}>-</Text>
        </Pressable>
        <Text style={styles.quantityValue}>{value}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Tăng ${label.toLowerCase()}`}
          style={styles.quantityButton}
          onPress={() => onChange(value + 1)}
        >
          <Text style={styles.quantityButtonText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const formatVnd = (amount: number) => `${amount.toLocaleString('vi-VN')} đ`;

export default function BookingScreen({ navigation, route }: BookingProps) {
  const { homestay } = route.params;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [breakfast, setBreakfast] = useState(false);
  const [nights, setNights] = useState(1);
  const [guests, setGuests] = useState(1);

  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [confirmVisible, setConfirmVisible] = useState(false);

  const roomTotal = homestay.price * nights;
  const perPersonTotal = Math.ceil(roomTotal / guests);

  const handleSubmit = () => {
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    let valid = true;
    if (!trimmedName) {
      setNameError('Họ tên không được trống');
      valid = false;
    } else {
      setNameError('');
    }

    if (!/^0\d{9}$/.test(trimmedPhone)) {
      setPhoneError('Số điện thoại gồm 10 chữ số, bắt đầu bằng 0');
      valid = false;
    } else {
      setPhoneError('');
    }

    if (valid) {
      setConfirmVisible(true);
    }
  };

  const handleConfirm = () => {
    setConfirmVisible(false);
    Alert.alert('Thành công', `Đã đặt phòng tại ${homestay.name}`, [
      { text: 'OK', onPress: () => navigation.popToTop() },
    ]);
  };

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={styles.title}>{homestay.name}</Text>

      <QuantityControl label="Số đêm" value={nights} onChange={setNights} />
      <QuantityControl label="Số người" value={guests} onChange={setGuests} />

      <View style={styles.estimateCard}>
        <Text style={styles.estimateTitle}>Chi phí dự kiến</Text>
        <View style={styles.estimateLine}>
          <Text style={styles.estimateLabel}>Tiền phòng</Text>
          <Text style={styles.estimateValue}>
            {formatVnd(homestay.price)} x {nights} đêm
          </Text>
        </View>
        <View style={styles.estimateLine}>
          <Text style={styles.estimateLabel}>Tổng tiền phòng</Text>
          <Text style={styles.estimateTotal}>{formatVnd(roomTotal)}</Text>
        </View>
        <View style={styles.estimateLine}>
          <Text style={styles.estimateLabel}>Chia đều {guests} người</Text>
          <Text style={styles.estimateTotal}>~{formatVnd(perPersonTotal)}/người</Text>
        </View>
        <Text style={styles.estimateNote}>
          Ước tính chưa gồm phụ thu ăn sáng hoặc chi phí phát sinh.
        </Text>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Họ tên</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập họ tên"
          placeholderTextColor={colors.mute}
          value={fullName}
          onChangeText={(t) => {
            setFullName(t);
            if (nameError) setNameError('');
          }}
        />
        {nameError ? <Text style={styles.error}>{nameError}</Text> : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Số điện thoại</Text>
        <TextInput
          style={styles.input}
          placeholder="0xxxxxxxxx"
          placeholderTextColor={colors.mute}
          keyboardType="phone-pad"
          maxLength={10}
          value={phone}
          onChangeText={(t) => {
            setPhone(t);
            if (phoneError) setPhoneError('');
          }}
        />
        {phoneError ? <Text style={styles.error}>{phoneError}</Text> : null}
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.label}>Có ăn sáng</Text>
        <Switch value={breakfast} onValueChange={setBreakfast} />
      </View>

      <Pressable style={styles.primaryBtn} onPress={handleSubmit}>
        <Text style={styles.primaryBtnText}>Xác nhận đặt phòng</Text>
      </Pressable>

      <Modal
        visible={confirmVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmVisible(false)}
      >
        <View style={styles.backdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Xác nhận đặt phòng</Text>
            <Text style={styles.modalLine}>Homestay: {homestay.name}</Text>
            <Text style={styles.modalLine}>Số đêm: {nights}</Text>
            <Text style={styles.modalLine}>Số người: {guests}</Text>
            <Text style={styles.modalLine}>Tổng tiền phòng: {formatVnd(roomTotal)}</Text>
            <Text style={styles.modalLine}>
              Chia đều: ~{formatVnd(perPersonTotal)}/người
            </Text>
            <Text style={styles.modalLine}>Họ tên: {fullName.trim()}</Text>
            <Text style={styles.modalLine}>SĐT: {phone.trim()}</Text>
            <Text style={styles.modalLine}>
              Ăn sáng: {breakfast ? 'Có (phụ thu chưa tính)' : 'Không'}
            </Text>

            <View style={styles.modalActions}>
              <Pressable style={styles.cancelBtn} onPress={() => setConfirmVisible(false)}>
                <Text style={styles.cancelText}>Huỷ</Text>
              </Pressable>
              <Pressable style={styles.okBtn} onPress={handleConfirm}>
                <Text style={styles.primaryBtnText}>Đồng ý</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: space.lg, gap: space.md },
  title: { fontSize: 22, fontWeight: '700', color: colors.ink },
  field: { gap: 6 },
  label: { fontSize: 15, fontWeight: '600', color: colors.ink },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  quantityControls: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  quantityButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonDisabled: { opacity: 0.4 },
  quantityButtonText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  quantityValue: {
    minWidth: 24,
    textAlign: 'center',
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
  },
  estimateCard: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    gap: space.sm,
  },
  estimateTitle: { fontSize: 17, fontWeight: '700', color: colors.ink },
  estimateLine: { flexDirection: 'row', justifyContent: 'space-between', gap: space.sm },
  estimateLabel: { flex: 1, color: colors.mute, fontSize: 14 },
  estimateValue: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  estimateTotal: { color: colors.brand, fontSize: 14, fontWeight: '700' },
  estimateNote: { color: colors.mute, fontSize: 12, lineHeight: 18 },
  input: {
    padding: 12,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    color: colors.ink,
    fontSize: 16,
  },
  error: { color: '#dc2626', fontSize: 13 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  primaryBtn: {
    marginTop: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: space.lg,
  },
  modalCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.lg,
    gap: space.sm,
  },
  modalTitle: { fontSize: 18, fontWeight: '700', color: colors.ink, marginBottom: 4 },
  modalLine: { fontSize: 15, color: colors.ink },
  modalActions: { flexDirection: 'row', gap: space.md, marginTop: space.md },
  cancelBtn: {
    flex: 1,
    padding: space.md,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.mute,
    alignItems: 'center',
  },
  cancelText: { color: colors.ink, fontSize: 16, fontWeight: '600' },
  okBtn: {
    flex: 1,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    alignItems: 'center',
  },
});
