import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Image, Dimensions, TextInput,
} from 'react-native'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { getFeaturedProducts, categories } from '../../data/products'
import ProductCard from '../../components/products/ProductCard'
import Colors from '../../constants/colors'

const { width } = Dimensions.get('window')

const features = [
  { icon: 'leaf',          label: '100% Organic',     color: Colors.primary[600] },
  { icon: 'car-sport',     label: 'Fast Delivery',    color: '#3b82f6' },
  { icon: 'shield-checkmark', label: 'Guaranteed',   color: Colors.accent[500] },
  { icon: 'refresh-circle', label: 'Seasonal Fresh', color: '#8b5cf6' },
]

const testimonials = [
  { name: 'Sarah M.', text: 'The freshest produce I've ever had delivered!', avatar: 'S', rating: 5 },
  { name: 'James T.', text: 'The weekly veggie box is a game changer for our family.', avatar: 'J', rating: 5 },
]

export default function HomeScreen() {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const featured = getFeaturedProducts()

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 32 }}
    >
      {/* ── Header / Hero ── */}
      <LinearGradient
        colors={['#f0fdf4', '#dcfce7', '#fff']}
        style={[styles.hero, { paddingTop: insets.top + 16 }]}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <View>
            <Text style={styles.greeting}>Good morning 👋</Text>
            <View style={styles.logoRow}>
              <View style={styles.logoIcon}>
                <Ionicons name="leaf" size={18} color={Colors.white} />
              </View>
              <Text style={styles.logoText}>GreenBasket</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() => router.push('/(tabs)/cart')}
            accessibilityLabel="Go to cart"
          >
            <Ionicons name="cart-outline" size={24} color={Colors.primary[700]} />
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => router.push('/(tabs)/shop')}
          activeOpacity={0.8}
          accessibilityLabel="Search products"
        >
          <Ionicons name="search" size={18} color={Colors.gray[400]} />
          <Text style={styles.searchPlaceholder}>Search organic produce...</Text>
        </TouchableOpacity>

        {/* Hero banner */}
        <View style={styles.heroBanner}>
          <View style={styles.heroBannerText}>
            <Text style={styles.heroTag}>🌿 Farm Fresh · Certified Organic</Text>
            <Text style={styles.heroTitle}>From Farm{'\n'}to Your Door</Text>
            <Text style={styles.heroSub}>Harvested within 24 hrs of delivery</Text>
            <TouchableOpacity
              style={styles.heroBtn}
              onPress={() => router.push('/(tabs)/shop')}
              accessibilityRole="button"
            >
              <Text style={styles.heroBtnText}>Shop Now</Text>
              <Ionicons name="arrow-forward" size={16} color={Colors.white} />
            </TouchableOpacity>
          </View>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=300&q=80' }}
            style={styles.heroImage}
            resizeMode="cover"
          />
        </View>
      </LinearGradient>

      {/* ── Stats strip ── */}
      <View style={styles.statsStrip}>
        {[['50+', 'Farms'], ['200+', 'Products'], ['15K+', 'Customers'], ['98%', 'Satisfaction']].map(([val, lab]) => (
          <View key={lab} style={styles.stat}>
            <Text style={styles.statVal}>{val}</Text>
            <Text style={styles.statLab}>{lab}</Text>
          </View>
        ))}
      </View>

      {/* ── Categories ── */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/shop')}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catScroll}>
          {categories.filter(c => c.id !== 'all').map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={styles.catChip}
              onPress={() => router.push({ pathname: '/(tabs)/shop', params: { category: cat.id } })}
              accessibilityLabel={cat.name}
            >
              <Text style={styles.catEmoji}>{cat.emoji}</Text>
              <Text style={styles.catName}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── Featured Products ── */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Products</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/shop')}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.productsGrid}>
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </View>
      </View>

      {/* ── Why GreenBasket ── */}
      <View style={[styles.section, styles.featuresSection]}>
        <Text style={[styles.sectionTitle, { marginBottom: 16 }]}>Why GreenBasket?</Text>
        <View style={styles.featuresGrid}>
          {features.map(({ icon, label, color }) => (
            <View key={label} style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: color + '18' }]}>
                <Ionicons name={icon} size={22} color={color} />
              </View>
              <Text style={styles.featureLabel}>{label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* ── Bundle Banner ── */}
      <TouchableOpacity
        onPress={() => router.push({ pathname: '/(tabs)/shop', params: { category: 'bundles' } })}
        activeOpacity={0.9}
        style={styles.bundleBanner}
        accessibilityRole="button"
        accessibilityLabel="Explore bundles"
      >
        <LinearGradient colors={['#14532d', '#16a34a']} style={styles.bundleGrad}>
          <Text style={styles.bundleEmoji}>🧺</Text>
          <Text style={styles.bundleTitle}>Try Our Seasonal Bundles</Text>
          <Text style={styles.bundleSub}>Save up to 25% · Free delivery included</Text>
          <View style={styles.bundleBtn}>
            <Text style={styles.bundleBtnText}>Explore Bundles</Text>
            <Ionicons name="arrow-forward" size={14} color={Colors.primary[700]} />
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* ── Testimonials ── */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>What customers say</Text>
        {testimonials.map(t => (
          <View key={t.name} style={styles.testimonialCard}>
            <View style={styles.testimonialStars}>
              {[...Array(t.rating)].map((_, i) => (
                <Ionicons key={i} name="star" size={13} color={Colors.amber} />
              ))}
            </View>
            <Text style={styles.testimonialText}>"{t.text}"</Text>
            <View style={styles.testimonialAuthor}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{t.avatar}</Text>
              </View>
              <Text style={styles.testimonialName}>{t.name}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  // Hero
  hero:        { paddingHorizontal: 16, paddingBottom: 24 },
  topBar:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  greeting:    { fontSize: 12, color: Colors.gray[500], marginBottom: 2 },
  logoRow:     { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoIcon:    { width: 28, height: 28, borderRadius: 99, backgroundColor: Colors.primary[600], alignItems: 'center', justifyContent: 'center' },
  logoText:    { fontSize: 20, fontWeight: '800', color: Colors.primary[700] },
  cartBtn:     { padding: 8, borderRadius: 12, backgroundColor: Colors.primary[50] },
  searchBar:   { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.white, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  searchPlaceholder: { fontSize: 14, color: Colors.gray[400], flex: 1 },

  heroBanner: { flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 20, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4 },
  heroBannerText: { flex: 1, padding: 18, justifyContent: 'center' },
  heroTag:    { fontSize: 10, color: Colors.primary[600], fontWeight: '700', letterSpacing: 0.3, marginBottom: 6 },
  heroTitle:  { fontSize: 22, fontWeight: '800', color: Colors.gray[900], lineHeight: 28, marginBottom: 6 },
  heroSub:    { fontSize: 12, color: Colors.gray[500], marginBottom: 14 },
  heroBtn:    { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.primary[600], borderRadius: 99, paddingHorizontal: 16, paddingVertical: 9, alignSelf: 'flex-start' },
  heroBtnText: { color: Colors.white, fontWeight: '700', fontSize: 13 },
  heroImage:  { width: 130, height: 160 },

  // Stats
  statsStrip: { flexDirection: 'row', backgroundColor: Colors.primary[700], paddingVertical: 16, paddingHorizontal: 8 },
  stat:       { flex: 1, alignItems: 'center' },
  statVal:    { fontSize: 18, fontWeight: '800', color: Colors.white },
  statLab:    { fontSize: 10, color: Colors.primary[200], marginTop: 1 },

  // Section
  section:       { paddingHorizontal: 16, marginTop: 28 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle:  { fontSize: 18, fontWeight: '800', color: Colors.gray[900] },
  seeAll:        { fontSize: 13, color: Colors.primary[600], fontWeight: '600' },

  // Categories
  catScroll: { paddingBottom: 4, gap: 10 },
  catChip:   { alignItems: 'center', backgroundColor: Colors.white, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2, minWidth: 72 },
  catEmoji:  { fontSize: 24, marginBottom: 5 },
  catName:   { fontSize: 11, fontWeight: '600', color: Colors.gray[700] },

  // Products
  productsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },

  // Features
  featuresSection: { backgroundColor: Colors.gray[50], marginHorizontal: 0, paddingHorizontal: 16, paddingVertical: 24, marginTop: 28 },
  featuresGrid:    { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  featureCard:     { width: (width - 56) / 2, backgroundColor: Colors.white, borderRadius: 16, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  featureIcon:     { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  featureLabel:    { fontSize: 13, fontWeight: '700', color: Colors.gray[800] },

  // Bundle banner
  bundleBanner: { marginHorizontal: 16, marginTop: 28, borderRadius: 20, overflow: 'hidden' },
  bundleGrad:   { padding: 24, alignItems: 'center' },
  bundleEmoji:  { fontSize: 40, marginBottom: 8 },
  bundleTitle:  { fontSize: 20, fontWeight: '800', color: Colors.white, textAlign: 'center', marginBottom: 4 },
  bundleSub:    { fontSize: 13, color: '#86efac', textAlign: 'center', marginBottom: 16 },
  bundleBtn:    { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.white, borderRadius: 99, paddingHorizontal: 20, paddingVertical: 10 },
  bundleBtnText: { fontSize: 13, fontWeight: '700', color: Colors.primary[700] },

  // Testimonials
  testimonialCard:   { backgroundColor: Colors.white, borderRadius: 16, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  testimonialStars:  { flexDirection: 'row', gap: 2, marginBottom: 8 },
  testimonialText:   { fontSize: 13, color: Colors.gray[600], fontStyle: 'italic', lineHeight: 20, marginBottom: 12 },
  testimonialAuthor: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avatar:            { width: 32, height: 32, borderRadius: 99, backgroundColor: Colors.primary[600], alignItems: 'center', justifyContent: 'center' },
  avatarText:        { color: Colors.white, fontWeight: '700', fontSize: 13 },
  testimonialName:   { fontSize: 13, fontWeight: '600', color: Colors.gray[800] },
})
