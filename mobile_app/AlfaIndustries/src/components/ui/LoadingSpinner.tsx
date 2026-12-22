import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { colors } from '@/constants/colors';

type Props = { full?: boolean; size?: 'small' | 'large' };

export default function LoadingSpinner({ full = true, size = 'large' }: Props) {
  return (
    <View style={[styles.wrap, full && styles.full]}>
      <ActivityIndicator size={size} color={colors.primary[600]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  full: { flex: 1 },
});
