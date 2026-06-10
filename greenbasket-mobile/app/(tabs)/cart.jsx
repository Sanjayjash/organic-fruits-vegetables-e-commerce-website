import {
  View, Text, FlatList, TouchableOpacity,
  Image, StyleSheet, Alert,
} from 'react-native'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import useCartStore from '../../store/cartStore'
import Button from '../../components/ui/Button'
import Colors from '../../constants/colors'

export default function CartScreen() {
  const insets = useSafeAreaInsets()
  const router = useRouter()
  const { items, removeItem, updateQuantity, clearCart } = useCartStore()

  const subtotal    = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const deliveryFee = subtotal >= 50 ? 0 : 4.99
  const tax         = subtotal * 0.08
  const total       = subtotal + deliveryFee + tax

  const handleClear = () => {
    Alert.alert('Clear Cart', 'Remove all items from your cart?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearCart },
    ])
  }

  if (items.length === 0) {
    return (
      <View style={[styles.empty, { paddingTop: insets.top }]}>
        <View style={styles.emptyIcon}>
          <Ionicons name="cart-outline" size={56} color={Colors.primary[300]} />
        </View>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySub}>Add some fresh organic produce to get started!</Text>
        <Button onPress={() => router.push('/(tabs)/shop')} style={styles.emptyBtn}>
          Start Shopping
        </Button>
      </View>
    )
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Cart</Text>
        <TouchableOpacity onPress={handleClear} accessibilityLabel="Clear cart">
          <Text style={styles.clearBtn}>Clear all</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={i => String(i.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>Order Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal ({items.length} items)</Text>
              <Text style={styles.summaryVal}>${subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              {deliveryFee === 0
                ? <Text style={[styles.summaryVal, { color: Colors.primary[600] }]}>Free 🎉</Text>
                : <Text style={styles.summaryVal}>${deliveryFee.toFixed(2)}</Text>}
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Tax (8%)</Text>
              <Text style={styles.summaryVal}>${tax.toFixed(2)}</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalVal}>${total.toFixed(2)}</Text>
            </View>
            {subtotal < 50 && (
              <View style={styles.freeDeliveryHint}>
                <Ionicons name="information-circle" size={14} color={Colors.accent[600]} />
                <Text style={styles.freeDeliveryText}>
                  Add ${(50 - subtotal).toFixed(2)} more for free delivery!
                </Text>
              </View>
            )}
            <Button
              onPress={() => router.push('/checkout')}
              size="lg"
              style={styles.checkoutBtn}
            >
              Proceed to Checkout · ${total.toFixed(2)}
            </Button>
            <Text style={styles.secureNote}>🔒 Secure checkout · SSL encrypted</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <TouchableOpacity onPress={() => router.push(`/product/${item.id}`)}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
            </TouchableOpacity>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
              <Text style={styles.itemWeight}>{item.weight}</Text>
              <View style={styles.itemBottom}>
                {/* Quantity controls */}
                <View style={styles.qtyControl}>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                    accessibilityLabel="Decrease quantity"
                  >
                    <Ionicons name="remove" size={16} color={Colors.gray[600]} />
                  </TouchableOpacity>
                  <Text style={styles.qtyText}>{item.quantity}</Text>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                    accessibilityLabel="Increase quantity"
                  >
                    <Ionicons name="add" size={16} color={Colors.gray[600]} />
                  </TouchableOpacity>
                </View>
                <View style={styles.itemRight}>
                  <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
                  <TouchableOpacity
                    onPress={() => removeItem(item.id)}
                    style={styles.removeBtn}
                    accessibilityLabel={`Remove ${item.name}`}
                  >
                    <Ionicons name="trash-outline" size={16} color={Colors.gray[400]} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  title:     { fontSize: 22, fontWeight: '800', color: Colors.gray[900] },
  clearBtn:  { fontSize: 14, color: Colors.red, fontWeight: '600' },

  list: { paddingHorizontal: 16, paddingBottom: 32 },

  cartItem:   { flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 16, padding: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1, gap: 12 },
  itemImage:  { width: 80, height: 80, borderRadius: 12, backgroundColor: Colors.gray[100] },
  itemInfo:   { flex: 1, justifyContent: 'space-between' },
  itemName:   { fontSize: 14, fontWeight: '700', color: Colors.gray[900], lineHeight: 20 },
  itemWeight: { fontSize: 12, color: Colors.gray[400] },
  itemBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  qtyControl: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderColor: Colors.gray[200], borderRadius: 10, paddingHorizontal: 4, paddingVertical: 2 },
  qtyBtn:     { padding: 4 },
  qtyText:    { fontSize: 14, fontWeight: '700', color: Colors.gray[900], minWidth: 20, textAlign: 'center' },
  itemRight:  { flexDirection: 'row', alignItems: 'center', gap: 10 },
  itemPrice:  { fontSize: 15, fontWeight: '800', color: Colors.primary[700] },
  removeBtn:  { padding: 4 },

  summary:       { backgroundColor: Colors.white, borderRadius: 20, padding: 20, marginTop: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  summaryTitle:  { fontSize: 17, fontWeight: '800', color: Colors.gray[900], marginBottom: 14 },
  summaryRow:    { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryLabel:  { fontSize: 14, color: Colors.gray[500] },
  summaryVal:    { fontSize: 14, fontWeight: '600', color: Colors.gray[800] },
  totalRow:      { borderTopWidth: 1, borderTopColor: Colors.gray[200], paddingTop: 12, marginTop: 4 },
  totalLabel:    { fontSize: 16, fontWeight: '800', color: Colors.gray[900] },
  totalVal:      { fontSize: 18, fontWeight: '800', color: Colors.primary[700] },
  freeDeliveryHint: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.accent[50], borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, marginTop: 10, marginBottom: 4 },
  freeDeliveryText: { fontSize: 12, color: Colors.accent[600], fontWeight: '600', flex: 1 },
  checkoutBtn:   { marginTop: 16 },
  secureNote:    { fontSize: 12, color: Colors.gray[400], textAlign: 'center', marginTop: 10 },

  empty:      { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  emptyIcon:  { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.primary[50], alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  emptyTitle: { fontSize: 20, fontWeight: '800', color: Colors.gray[900], marginBottom: 8 },
  emptySub:   { fontSize: 14, color: Colors.gray[500], textAlign: 'center', marginBottom: 28 },
  emptyBtn:   { width: '100%' },
})
