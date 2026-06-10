import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import useWishlistStore from '../../store/wishlistStore'
import useCartStore from '../../store/cartStore'
import StarRating from '../../components/ui/StarRating'
import Button from '../../components/ui/Button'
import Colors from '../../constants/colors'

export default function WishlistScreen() {
  const insets = useSafeAreaInsets()
  const router = useRouter()
  const { items, toggle } = useWishlistStore()
  const addItem = useCartStore(s => s.addItem)

  if (items.length === 0) {
    return (
      <View style={[styles.empty, { paddingTop: insets.top }]}>
        <View style={styles.emptyIcon}>
          <Ionicons name="heart-outline" size={56} color={Colors.primary[300]} />
        </View>
        <Text style={styles.emptyTitle}>No saved items</Text>
        <Text style={styles.emptySub}>Tap the heart on any product to save it here.</Text>
        <Button onPress={() => router.push('/(tabs)/shop')} style={styles.emptyBtn}>
          Explore Products
        </Button>
      </View>
    )
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Wishlist</Text>
        <Text style={styles.count}>{items.length} {items.length === 1 ? 'item' : 'items'}</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={i => String(i.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/product/${item.id}`)}
            activeOpacity={0.92}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
              <StarRating rating={item.rating} size={12} />
              <View style={styles.priceRow}>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <Text style={styles.unit}>{item.unit}</Text>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.addBtn}
                  onPress={() => { addItem(item, 1); toggle(item) }}
                  accessibilityLabel={`Add ${item.name} to cart`}
                >
                  <Ionicons name="cart-outline" size={14} color={Colors.white} />
                  <Text style={styles.addBtnText}>Add to Cart</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => toggle(item)}
                  accessibilityLabel={`Remove ${item.name} from wishlist`}
                >
                  <Ionicons name="heart" size={18} color={Colors.red} />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  title:     { fontSize: 22, fontWeight: '800', color: Colors.gray[900] },
  count:     { fontSize: 14, color: Colors.gray[400], fontWeight: '600' },
  list:      { paddingHorizontal: 16, paddingBottom: 32 },

  card:    { flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 16, padding: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1, gap: 12 },
  image:   { width: 90, height: 90, borderRadius: 12, backgroundColor: Colors.gray[100] },
  info:    { flex: 1, justifyContent: 'space-between' },
  itemName: { fontSize: 14, fontWeight: '700', color: Colors.gray[900], lineHeight: 20, marginBottom: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 5, marginVertical: 6 },
  price:   { fontSize: 16, fontWeight: '800', color: Colors.primary[700] },
  unit:    { fontSize: 11, color: Colors.gray[400] },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  addBtn:  { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, backgroundColor: Colors.primary[600], borderRadius: 10, paddingVertical: 8 },
  addBtnText: { color: Colors.white, fontSize: 12, fontWeight: '700' },
  removeBtn: { padding: 6 },

  empty:     { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  emptyIcon: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.primary[50], alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  emptyTitle: { fontSize: 20, fontWeight: '800', color: Colors.gray[900], marginBottom: 8 },
  emptySub:  { fontSize: 14, color: Colors.gray[500], textAlign: 'center', marginBottom: 28 },
  emptyBtn:  { width: '100%' },
})
