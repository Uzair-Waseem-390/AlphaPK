import { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { purchasesApi } from '@/services/purchasesApi';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import PageHeader from '@/components/ui/PageHeader';
import SearchBar from '@/components/ui/SearchBar';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';

type Supplier = { id: number; name: string; code: string; };

export default function SuppliersScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const { data, loading, initialLoading, error, refetch, setFilters, meta } =
    usePaginatedList<Supplier>((p) => purchasesApi.suppliers.getAll(p), {}, 500);

  const filtered = search
    ? data.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.code.toLowerCase().includes(search.toLowerCase()))
    : data;

  if (initialLoading) return <LoadingSpinner />;

  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      <PageHeader title="Suppliers" subtitle={`${meta.count} total`} />
      <View style={styles.searchWrap}>
        <SearchBar onSearch={setSearch} value={search} placeholder="Search suppliers…" />
      </View>
      {error && <ErrorBanner message={error} onRetry={refetch} />}
      <FlatList
        data={filtered} keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <View style={styles.avatar}><Text style={styles.avatarText}>{item.name[0]?.toUpperCase()}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.code}>{item.code}</Text>
              </View>
            </View>
          </View>
        )}
        contentContainerStyle={[styles.list, !filtered.length && styles.listEmpty]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading && !initialLoading} onRefresh={refetch} tintColor={colors.primary[600]} />}
        ListEmptyComponent={!loading ? <EmptyState title="No suppliers" icon="🏢" /> : null}
        ItemSeparatorComponent={() => <View style={{ height: Spacing[2] }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.neutral[50] },
  searchWrap: { paddingHorizontal: Spacing[4], paddingBottom: Spacing[2] },
  list: { paddingHorizontal: Spacing[4], paddingBottom: Spacing[4] },
  listEmpty: { flex: 1 },
  card: { backgroundColor: colors.white, borderRadius: Radius.xl, padding: Spacing[4], ...Shadows.card },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing[3] },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary[100], alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: Typography.size.base, fontFamily: 'Inter_700Bold', color: colors.primary[700] },
  name: { fontSize: Typography.size.base, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900] },
  code: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[500], marginTop: 2 },
});
