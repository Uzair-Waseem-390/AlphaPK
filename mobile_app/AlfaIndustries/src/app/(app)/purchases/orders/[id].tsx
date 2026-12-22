import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { purchasesApi } from '@/services/purchasesApi';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import DetailRow from '@/components/ui/DetailRow';
import Badge, { BadgeVariant } from '@/components/ui/Badge';
import StatCard from '@/components/ui/StatCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Spacing, Typography } from '@/constants/theme';
import { formatCurrency } from '@/utils/helpers';
import { extractErrorMessage } from '@/utils/errorMessage';

type OrderItem = { id: number; product_name: string; product_code: string; quantity: number; unit_price: string; gst: number; wht: number; line_total: string; };
type Order = { id: number; order_number: string; status: string; payment_status: string; net_payable: string; paid_amount: string; outstanding: string; created_at: string; supplier: { name: string; code: string }; items: OrderItem[]; };

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    purchasesApi.orders.getById(Number(id))
      .then((r) => setOrder(r as Order))
      .catch((e) => setError(extractErrorMessage(e)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorBanner message={error} />;
  if (!order) return null;

  const payBadge = (s: string): BadgeVariant => s === 'paid' ? 'paid' : s === 'partial' ? 'partial' : 'unpaid';

  return (
    <ScrollView style={styles.root} contentContainerStyle={{ paddingBottom: insets.bottom + Spacing[8] }}>
      <PageHeader title={order.order_number} showBack right={<Badge variant={order.status as BadgeVariant} label={order.status} />} />

      <View style={styles.statsRow}>
        <StatCard label="Net Payable" value={formatCurrency(parseFloat(order.net_payable))} accent={colors.primary[700]} style={{ flex: 1 }} />
        <StatCard label="Outstanding" value={formatCurrency(parseFloat(order.outstanding ?? '0'))} accent={colors.warning[600]} style={{ flex: 1 }} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Supplier</Text>
        <Card><DetailRow label="Name" value={order.supplier.name} /><DetailRow label="Code" value={order.supplier.code} /></Card>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Details</Text>
        <Card>
          <DetailRow label="Status" value={order.status} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: Spacing[2], borderBottomWidth: 1, borderBottomColor: colors.neutral[100] }}>
            <Text style={styles.detailLabel}>Payment</Text>
            <Badge variant={payBadge(order.payment_status)} label={order.payment_status} />
          </View>
          <DetailRow label="Net Payable" value={formatCurrency(parseFloat(order.net_payable))} />
          <DetailRow label="Paid" value={formatCurrency(parseFloat(order.paid_amount ?? '0'))} />
          <DetailRow label="Created" value={new Date(order.created_at).toLocaleDateString()} />
        </Card>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Items ({order.items?.length ?? 0})</Text>
        {(order.items ?? []).map((item) => (
          <Card key={item.id} style={{ marginBottom: Spacing[2] }}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemName}>{item.product_name}</Text>
              <Text style={styles.itemTotal}>{formatCurrency(parseFloat(item.line_total))}</Text>
            </View>
            <Text style={styles.itemCode}>{item.product_code}</Text>
            <View style={styles.itemMeta}>
              <Text style={styles.metaText}>Qty: {item.quantity}</Text>
              <Text style={styles.metaText}>Price: {formatCurrency(parseFloat(item.unit_price))}</Text>
              {item.gst > 0 && <Text style={styles.metaText}>GST: {item.gst}%</Text>}
              {item.wht > 0 && <Text style={styles.metaText}>WHT: {item.wht}%</Text>}
            </View>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.neutral[50] },
  statsRow: { flexDirection: 'row', gap: Spacing[3], paddingHorizontal: Spacing[4], marginBottom: Spacing[4] },
  section: { paddingHorizontal: Spacing[4], marginBottom: Spacing[4] },
  sectionTitle: { fontSize: Typography.size.md, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900], marginBottom: Spacing[2] },
  detailLabel: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[500] },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  itemName: { fontSize: Typography.size.base, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900], flex: 1 },
  itemTotal: { fontSize: Typography.size.base, fontFamily: 'Inter_700Bold', color: colors.primary[700] },
  itemCode: { fontSize: Typography.size.xs, color: colors.neutral[400], marginTop: 2 },
  itemMeta: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing[3], marginTop: Spacing[2] },
  metaText: { fontSize: Typography.size.xs, color: colors.neutral[500] },
});
