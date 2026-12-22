import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Radius, Spacing, Typography } from '@/constants/theme';

type Props = {
  onSearch: (value: string) => void;
  placeholder?: string;
  value?: string;
};

export default function SearchBar({ onSearch, placeholder = 'Search...', value: controlledValue }: Props) {
  const [internal, setInternal] = useState('');
  const value = controlledValue !== undefined ? controlledValue : internal;

  const handleSubmit = () => onSearch(value);
  const handleClear = () => { setInternal(''); onSearch(''); };

  return (
    <View style={styles.row}>
      <View style={styles.inputWrap}>
        <Text style={styles.icon}>🔍</Text>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={(t) => { setInternal(t); if (t === '') onSearch(''); }}
          placeholder={placeholder}
          placeholderTextColor={colors.neutral[400]}
          returnKeyType="search"
          onSubmitEditing={handleSubmit}
          autoCorrect={false}
          autoCapitalize="none"
        />
        {value.length > 0 && (
          <Pressable onPress={handleClear} hitSlop={8}>
            <Text style={styles.clear}>✕</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Spacing[2] },
  inputWrap: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: colors.neutral[200],
    borderRadius: Radius.lg, backgroundColor: colors.white,
    paddingHorizontal: Spacing[3], height: 42,
  },
  icon: { fontSize: 14, marginRight: Spacing[2], opacity: 0.5 },
  input: { flex: 1, fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[900] },
  clear: { fontSize: 12, color: colors.neutral[400], paddingLeft: Spacing[2] },
});
