import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Switch, Alert } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import useCartStore from '../../store/cartStore'
import useWishlistStore from '../../store/wishlistStore'
import Colors from '../../constants/colors'

const menuItems = [
  { icon: 'receipt-outline',      label: 'My Orders',         subtitle: 'Track & manage orders' },
  { icon: 'location-outline',     label: 'Saved Addresses',   subtitle: 'Manage delivery addresses' },
  { icon: 'card-outline',         label: 'Payment Methods',   subtitle: 'Cards & wallets' },
  { icon: 'gift-outline',         label: 'Promo Codes',       subtitle: 'Redeem vouchers' },
  { icon: 'leaf-outline',         label: 'Subscription Box',  subtitle: 'Manage your weekly box' },
  { icon: 'chatbubble-outline',   label: 'Contact Support',   subtitle: 'Chat, email or call us' },
  { icon: 'information-circle-outline', label: 'About GreenBasket', subtitle: 'Our story & values' },
]

function MenuItem({ icon, label, subtitle, onPress }) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.menuIcon}>
        <Ionicons name={icon} size={20} color={Colors.primary[600]} />
      </View>
      <View style={styles.menuText}>
        <Text style={styles.menuLabel}>{label}</Text>
        {subtitle && <Text style={styles.menuSub}>{subtitle}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={16} color={Colors.gray[300]} />
    </TouchableOpacity>
  )
}

export default function AccountScreen() {
  const insets = useSafeAreaInsets()
  const router = useRouter()
  const [notifications, setNotifications] = useState(true)
  const cartItems = useCartStore(s => s.items.length)
  const wishlistItems = useWishlistStore(s => s.items.length)

  const handleMenuPress = (label) => {
    if (label === 'Contact Support') router.push('/contact')
    else if (label === 'About GreenBasket') router.push('/about')
    else Alert.alert(label, 'This feature coming soon!')
  }

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 32 }}
    >
      {/* Profile card */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={32} color={Colors.white} />
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Guest User</Text>
          <Text style={styles.profileEmail}>Sign in to access your account</Text>
        </View>
        <TouchableOpacity
          style={styles.editBtn}
          accessibilityLabel="Edit profile"
        >
          <Ionicons name="create-outline" size={18} color={Colors.primary[600]} />
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        {[
          { icon: 'cart',        val: cartItems,    label: 'In Cart' },
          { icon: 'heart',       val: wishlistItems, label: 'Wishlisted' },
          { icon: 'star',        val: '0',           label: 'Orders' },
        ].map(({ icon, val, label }) => (
          <View key={label} style={styles.statItem}>
            <Ionicons name={icon} size={20} color={Colors.primary[600]} />
            <Text style={styles.statVal}>{val}</Text>
            <Text style={styles.statLabel}>{label}</Text>
          </View>
        ))}
      </View>

      {/* Menu */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.menuCard}>
          {menuItems.map((item, i) => (
            <View key={item.label}>
              <MenuItem {...item} onPress={() => handleMenuPress(item.label)} />
              {i < menuItems.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>
      </View>

      {/* Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.menuCard}>
          <View style={styles.menuItem}>
            <View style={styles.menuIcon}>
              <Ionicons name="notifications-outline" size={20} color={Colors.primary[600]} />
            </View>
            <View style={styles.menuText}>
              <Text style={styles.menuLabel}>Push Notifications</Text>
              <Text style={styles.menuSub}>Order updates & offers</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: Colors.gray[200], true: Colors.primary[400] }}
              thumbColor={notifications ? Colors.primary[600] : Colors.gray[400]}
            />
          </View>
        </View>
      </View>

      {/* Address */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Location</Text>
        <View style={[styles.menuCard, styles.addressCard]}>
          <Ionicons name="location" size={20} color={Colors.primary[600]} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.menuLabel}>GreenBasket Store</Text>
            <Text style={styles.menuSub}>DLF Mall of India, Noida 201301</Text>
            <Text style={styles.menuSub}>hello@greenbasket.com · (503) 555-0147</Text>
          </View>
        </View>
      </View>

      {/* App info */}
      <Text style={styles.appVersion}>GreenBasket v1.0.0 · Made with 🌿</Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  profileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, margin: 16, borderRadius: 20, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  avatar:      { width: 60, height: 60, borderRadius: 30, backgroundColor: Colors.primary[600], alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 17, fontWeight: '800', color: Colors.gray[900] },
  profileEmail: { fontSize: 13, color: Colors.gray[400], marginTop: 2 },
  editBtn:     { padding: 8, borderRadius: 10, backgroundColor: Colors.primary[50] },

  stats:     { flexDirection: 'row', backgroundColor: Colors.white, marginHorizontal: 16, borderRadius: 16, padding: 16, marginBottom: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  statItem:  { flex: 1, alignItems: 'center', gap: 4 },
  statVal:   { fontSize: 20, fontWeight: '800', color: Colors.gray[900] },
  statLabel: { fontSize: 11, color: Colors.gray[400], fontWeight: '600' },

  section:      { marginTop: 20, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: Colors.gray[400], textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 10 },
  menuCard:     { backgroundColor: Colors.white, borderRadius: 16, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  menuItem:     { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  menuIcon:     { width: 36, height: 36, borderRadius: 10, backgroundColor: Colors.primary[50], alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  menuText:     { flex: 1 },
  menuLabel:    { fontSize: 14, fontWeight: '600', color: Colors.gray[900] },
  menuSub:      { fontSize: 12, color: Colors.gray[400], marginTop: 1 },
  divider:      { height: 1, backgroundColor: Colors.gray[50], marginLeft: 64 },

  addressCard: { flexDirection: 'row', alignItems: 'flex-start', padding: 16 },
  appVersion:  { textAlign: 'center', fontSize: 12, color: Colors.gray[400], marginTop: 28 },
})
