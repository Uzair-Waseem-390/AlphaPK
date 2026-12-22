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

type Product = { id: number; name: string; code: string; category?: { name: string }; };

export default function ProductsScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const { data, loading, initialLoading, error, refetch, setFilters, meta } =
    usePaginatedList<Product>((p) => purchasesApi.products.getAll(p), {}, 25);

  const handleSearch = (v: string) => { setSearch(v); setFilters({ search: v || undefined }); };

  if (initialLoading) return <LoadingSpinner />;

  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      <PageHeader title="Products" subtitle={`${meta.count} total`} />
      <View style={styles.searchWrap}>
        <SearchBar onSearch={handleSearch} value={search} placeholder="Search by name or code…" />
      </View>
      {error && <ErrorBanner message={error} onRetry={refetch} />}
      <FlatList
        data={data} keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.code}>{item.code}</Text>
            {item.category && <Text style={styles.cat}>{item.category.name}</Text>}
          </View>
        )}
        contentContainerStyle={[styles.list, !data.length && styles.listEmpty]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading && !initialLoading} onRefresh={refetch} tintColor={colors.primary[600]} />}
        ListEmptyComponent={!loading ? <EmptyState title="No products" icon="📦" /> : null}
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
  name: { fontSize: Typography.size.base, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900] },
  code: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[500], marginTop: 2 },
  cat: { fontSize: Typography.size.xs, fontFamily: 'Inter_400Regular', color: colors.accent[600], marginTop: 4 },
});
