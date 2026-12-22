import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { purchasesApi } from '@/services/purchasesApi';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import PageHeader from '@/components/ui/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';

type Shelf = { id: number; name: string; };

export default function ShelvesScreen() {
  const insets = useSafeAreaInsets();
  const { data, loading, initialLoading, error, refetch, meta } =
    usePaginatedList<Shelf>((p) => purchasesApi.shelves.getAll(p), {}, 25);

  if (initialLoading) return <LoadingSpinner />;

  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      <PageHeader title="Shelves" subtitle={`${meta.count} total`} />
      {error && <ErrorBanner message={error} onRetry={refetch} />}
      <FlatList
        data={data} keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.icon}>📚</Text>
            <Text style={styles.name}>{item.name}</Text>
          </View>
        )}
        contentContainerStyle={[styles.list, !data.length && styles.listEmpty]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading && !initialLoading} onRefresh={refetch} tintColor={colors.primary[600]} />}
        ListEmptyComponent={!loading ? <EmptyState title="No shelves" icon="📚" /> : null}
        ItemSeparatorComponent={() => <View style={{ height: Spacing[2] }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.neutral[50] },
  list: { paddingHorizontal: Spacing[4], paddingBottom: Spacing[4], paddingTop: Spacing[2] },
  listEmpty: { flex: 1 },
  card: { backgroundColor: colors.white, borderRadius: Radius.xl, padding: Spacing[4], ...Shadows.card, flexDirection: 'row', alignItems: 'center', gap: Spacing[3] },
  icon: { fontSize: 20 },
  name: { fontSize: Typography.size.base, fontFamily: 'Inter_500Medium', color: colors.neutral[900] },
});
