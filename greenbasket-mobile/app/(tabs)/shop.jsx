import { useState, useMemo } from 'react'
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, FlatList, Dimensions,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams } from 'expo-router'
import { products, categories } from '../../data/products'
import ProductCard from '../../components/products/ProductCard'
import Colors from '../../constants/colors'

const { width } = Dimensions.get('window')
const SORT_OPTIONS = [
  { value: 'default',    label: 'Featured' },
  { value: 'price-asc',  label: 'Price ↑' },
  { value: 'price-desc', label: 'Price ↓' },
  { value: 'rating',     label: 'Top Rated' },
]

export default function ShopScreen() {
  const insets = useSafeAreaInsets()
  const params = useLocalSearchParams()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState(params.category || 'all')
  const [sortBy, setSortBy] = useState('default')
  const [showSort, setShowSort] = useState(false)

  const filtered = useMemo(() => {
    let r = [...products]
    if (activeCategory !== 'all') r = r.filter(p => p.category === activeCategory)
    if (search.trim()) {
      const q = search.toLowerCase()
      r = r.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
    }
    if (sortBy === 'price-asc')  r.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') r.sort((a, b) => b.price - a.price)
    if (sortBy === 'rating')     r.sort((a, b) => b.rating - a.rating)
    return r
  }, [activeCategory, search, sortBy])

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Shop Organic</Text>
        <TouchableOpacity
          style={styles.sortBtn}
          onPress={() => setShowSort(!showSort)}
          accessibilityLabel="Sort options"
        >
          <Ionicons name="options-outline" size={18} color={Colors.primary[600]} />
          <Text style={styles.sortBtnText}>{SORT_OPTIONS.find(s => s.value === sortBy)?.label}</Text>
        </TouchableOpacity>
      </View>

      {/* Sort dropdown */}
      {showSort && (
        <View style={styles.sortMenu}>
          {SORT_OPTIONS.map(opt => (
            <TouchableOpacity
              key={opt.value}
              style={[styles.sortOption, sortBy === opt.value && styles.sortOptionActive]}
              onPress={() => { setSortBy(opt.value); setShowSort(false) }}
            >
              <Text style={[styles.sortOptionText, sortBy === opt.value && styles.sortOptionTextActive]}>
                {opt.label}
              </Text>
              {sortBy === opt.value && <Ionicons name="checkmark" size={16} color={Colors.primary[600]} />}
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Search */}
      <View style={styles.searchWrap}>
        <Ionicons name="search" size={16} color={Colors.gray[400]} style={styles.searchIcon} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search produce..."
          placeholderTextColor={Colors.gray[400]}
          style={styles.searchInput}
          returnKeyType="search"
          accessibilityLabel="Search products"
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')} accessibilityLabel="Clear search">
            <Ionicons name="close-circle" size={16} color={Colors.gray[400]} />
          </TouchableOpacity>
        )}
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catScroll}
        style={styles.catRow}
      >
        {categories.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.catChip, activeCategory === cat.id && styles.catChipActive]}
            onPress={() => setActiveCategory(cat.id)}
            accessibilityLabel={`Filter by ${cat.name}`}
          >
            <Text style={styles.catEmoji}>{cat.emoji}</Text>
            <Text style={[styles.catText, activeCategory === cat.id && styles.catTextActive]}>
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Result count */}
      <View style={styles.resultRow}>
        <Text style={styles.resultText}>
          <Text style={styles.resultCount}>{filtered.length}</Text> products
        </Text>
        {(activeCategory !== 'all' || search) && (
          <TouchableOpacity onPress={() => { setActiveCategory('all'); setSearch('') }}>
            <Text style={styles.clearFilters}>Clear filters</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Products grid */}
      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🌱</Text>
          <Text style={styles.emptyText}>No products found</Text>
          <Text style={styles.emptySub}>Try adjusting your search or filters</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => <ProductCard product={item} />}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontSize: 22, fontWeight: '800', color: Colors.gray[900] },
  sortBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: Colors.primary[50], borderRadius: 10 },
  sortBtnText: { fontSize: 13, color: Colors.primary[600], fontWeight: '600' },

  sortMenu: { marginHorizontal: 16, backgroundColor: Colors.white, borderRadius: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 8, zIndex: 10, marginBottom: 8 },
  sortOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.gray[50] },
  sortOptionActive: { backgroundColor: Colors.primary[50] },
  sortOptionText: { fontSize: 14, color: Colors.gray[700] },
  sortOptionTextActive: { color: Colors.primary[700], fontWeight: '700' },

  searchWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, borderRadius: 14, marginHorizontal: 16, marginBottom: 12, paddingHorizontal: 12, paddingVertical: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: Colors.gray[900] },

  catRow: { marginBottom: 10 },
  catScroll: { paddingHorizontal: 16, gap: 8 },
  catChip: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 99, backgroundColor: Colors.white, borderWidth: 1.5, borderColor: Colors.border },
  catChipActive: { backgroundColor: Colors.primary[600], borderColor: Colors.primary[600] },
  catEmoji: { fontSize: 14 },
  catText: { fontSize: 13, fontWeight: '600', color: Colors.gray[600] },
  catTextActive: { color: Colors.white },

  resultRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 10 },
  resultText: { fontSize: 13, color: Colors.gray[500] },
  resultCount: { fontWeight: '700', color: Colors.gray[800] },
  clearFilters: { fontSize: 13, color: Colors.primary[600], fontWeight: '600' },

  columnWrapper: { paddingHorizontal: 16, gap: 16 },
  grid: { paddingBottom: 24 },

  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 80 },
  emptyEmoji: { fontSize: 56, marginBottom: 12 },
  emptyText: { fontSize: 17, fontWeight: '700', color: Colors.gray[700], marginBottom: 4 },
  emptySub: { fontSize: 14, color: Colors.gray[400] },
})
