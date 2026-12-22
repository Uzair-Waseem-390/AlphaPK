import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { billingApi } from '@/services/billingApi';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import DetailRow from '@/components/ui/DetailRow';
import Badge, { BadgeVariant } from '@/components/ui/Badge';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import StatCard from '@/components/ui/StatCard';
import { colors } from '@/constants/colors';
import { Spacing, Typography } from '@/constants/theme';
import { formatCurrency } from '@/utils/helpers';
import { extractErrorMessage } from '@/utils/errorMessage';

type InvoiceItem = {
  id: number; product_name: string; product_code: string;
  quantity: number; effective_price: string; line_total: string;
  gst: number; wht: number; discount: number;
};
type Invoice = {
  id: number; bill_number: string; status: string; payment_status: string;
  payment_type: string; grand_total: string; subtotal: string;
  gst_total: string; wht_total: string; advance_amount: string;
  payment_due_date?: string; created_at: string;
  customer: { name: string; code: string; mobile?: string; address?: string };
  items: InvoiceItem[];
};

export default function InvoiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    billingApi.invoices.getById(Number(id))
      .then((r) => setInvoice(r as Invoice))
      .catch((e) => setError(extractErrorMessage(e)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorBanner message={error} />;
  if (!invoice) return null;

  const payVariant = (s: string): BadgeVariant =>
    s === 'paid' ? 'paid' : s === 'partial' ? 'partial' : 'unpaid';

  return (
    <ScrollView style={styles.root} contentContainerStyle={{ paddingBottom: insets.bottom + Spacing[8] }}>
      <PageHeader title={invoice.bill_number} showBack
        right={<Badge variant={invoice.status as BadgeVariant} label={invoice.status} />} />

      {/* Totals strip */}
      <View style={styles.statsRow}>
        <StatCard label="Grand Total" value={formatCurrency(parseFloat(invoice.grand_total))}
          accent={colors.primary[700]} style={{ flex: 1 }} />
        <StatCard label="Payment" value={invoice.payment_status}
          accent={invoice.payment_status === 'paid' ? colors.success[600] : colors.warning[600]} style={{ flex: 1 }} />
      </View>

      {/* Customer */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Customer</Text>
        <Card>
          <DetailRow label="Name" value={invoice.customer.name} />
          <DetailRow label="Code" value={invoice.customer.code} />
          {invoice.customer.mobile && <DetailRow label="Mobile" value={invoice.customer.mobile} />}
          {invoice.customer.address && <DetailRow label="Address" value={invoice.customer.address} />}
        </Card>
      </View>

      {/* Invoice details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Invoice Details</Text>
        <Card>
          <DetailRow label="Payment Type" value={invoice.payment_type} />
          <DetailRow label="Subtotal" value={formatCurrency(parseFloat(invoice.subtotal))} />
          <DetailRow label="GST" value={formatCurrency(parseFloat(invoice.gst_total))} />
          <DetailRow label="WHT" value={formatCurrency(parseFloat(invoice.wht_total))} />
          <DetailRow label="Grand Total" value={formatCurrency(parseFloat(invoice.grand_total))} />
          {invoice.advance_amount && parseFloat(invoice.advance_amount) > 0 &&
            <DetailRow label="Advance" value={formatCurrency(parseFloat(invoice.advance_amount))} />}
          {invoice.payment_due_date &&
            <DetailRow label="Due Date" value={new Date(invoice.payment_due_date).toLocaleDateString()} />}
          <DetailRow label="Created" value={new Date(invoice.created_at).toLocaleDateString()} />
        </Card>
      </View>

      {/* Line items */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Items ({invoice.items.length})</Text>
        {invoice.items.map((item) => (
          <Card key={item.id} style={{ marginBottom: Spacing[2] }}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemName}>{item.product_name}</Text>
              <Text style={styles.itemTotal}>{formatCurrency(parseFloat(item.line_total))}</Text>
            </View>
            <Text style={styles.itemCode}>{item.product_code}</Text>
            <View style={styles.itemMeta}>
              <Text style={styles.metaText}>Qty: {item.quantity}</Text>
              <Text style={styles.metaText}>Price: {formatCurrency(parseFloat(item.effective_price))}</Text>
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
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  itemName: { fontSize: Typography.size.base, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900], flex: 1 },
  itemTotal: { fontSize: Typography.size.base, fontFamily: 'Inter_700Bold', color: colors.primary[700] },
  itemCode: { fontSize: Typography.size.xs, fontFamily: 'Inter_400Regular', color: colors.neutral[400], marginTop: 2 },
  itemMeta: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing[3], marginTop: Spacing[2] },
  metaText: { fontSize: Typography.size.xs, fontFamily: 'Inter_400Regular', color: colors.neutral[500] },
});
