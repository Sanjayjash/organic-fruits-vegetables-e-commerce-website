import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import useCartStore from '../../store/cartStore'
import useWishlistStore from '../../store/wishlistStore'
import Badge from '../ui/Badge'
import StarRating from '../ui/StarRating'
import Colors from '../../constants/colors'

const { width } = Dimensions.get('window')
const CARD_WIDTH = (width - 48) / 2   // 2 columns with 16px padding + 16px gap

export default function ProductCard({ product }) {
  const router = useRouter()
  const addItem = useCartStore(s => s.addItem)
  const { toggle, isWishlisted } = useWishlistStore()
  const wishlisted = isWishlisted(product.id)
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  return (
    <TouchableOpacity
      style={[styles.card, { width: CARD_WIDTH }]}
      onPress={() => router.push(`/product/${product.id}`)}
      activeOpacity={0.92}
      accessibilityRole="button"
      accessibilityLabel={`View ${product.name}`}
    >
      {/* Image */}
      <View style={styles.imageWrap}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />

        {/* Badges */}
        {product.badge && (
          <View style={styles.badgePos}>
            <Badge label={product.badge} type={product.badgeType || 'green'} />
          </View>
        )}
        {discount && (
          <View style={styles.discountPos}>
            <Badge label={`-${discount}%`} type="red" />
          </View>
        )}

        {/* Wishlist */}
        <TouchableOpacity
          style={styles.wishBtn}
          onPress={() => toggle(product)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityLabel={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Ionicons
            name={wishlisted ? 'heart' : 'heart-outline'}
            size={18}
            color={wishlisted ? Colors.red : Colors.gray[400]}
          />
        </TouchableOpacity>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>

        <StarRating rating={product.rating} reviewCount={product.reviewCount} size={11} />

        <View style={styles.priceRow}>
          <View>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>${product.originalPrice.toFixed(2)}</Text>
            )}
          </View>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => addItem(product, 1)}
            accessibilityLabel={`Add ${product.name} to cart`}
          >
            <Ionicons name="add" size={20} color={Colors.white} />
          </TouchableOpacity>
        </View>

        {product.stock <= 10 && (
          <Text style={styles.stock}>Only {product.stock} left!</Text>
        )}
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 16,
  },
  imageWrap: { width: '100%', aspectRatio: 1, backgroundColor: Colors.gray[100] },
  image:     { width: '100%', height: '100%' },
  badgePos:  { position: 'absolute', top: 8, left: 8 },
  discountPos: { position: 'absolute', top: 8, right: 32 },
  wishBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 99,
    padding: 5,
  },
  info:     { padding: 10 },
  category: { fontSize: 10, color: Colors.gray[400], textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 },
  name:     { fontSize: 13, fontWeight: '700', color: Colors.gray[900], marginBottom: 5, lineHeight: 18 },
  priceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  price:    { fontSize: 16, fontWeight: '800', color: Colors.primary[700] },
  originalPrice: { fontSize: 11, color: Colors.gray[400], textDecorationLine: 'line-through' },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: Colors.primary[600],
    alignItems: 'center',
    justifyContent: 'center',
  },
  stock: { fontSize: 11, color: Colors.accent[600], fontWeight: '600', marginTop: 4 },
})
