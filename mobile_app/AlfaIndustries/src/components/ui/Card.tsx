import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '@/constants/colors';
import { Radius, Shadows, Spacing } from '@/constants/theme';

type Props = {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  padding?: number;
};

export default function Card({ children, onPress, style, padding = Spacing[4] }: Props) {
  const inner = (
    <View style={[styles.card, { padding }, style]}>
      {children}
    </View>
  );
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [pressed && { opacity: 0.85 }]}>
        {inner}
      </Pressable>
    );
  }
  return inner;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: Radius.xl,
    ...Shadows.card,
  },
});
