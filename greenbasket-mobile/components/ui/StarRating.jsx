import { View, Text, StyleSheet } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import Colors from '../../constants/colors'

export default function StarRating({ rating, reviewCount, size = 14 }) {
  return (
    <View style={styles.row}>
      {[1, 2, 3, 4, 5].map(i => (
        <Ionicons
          key={i}
          name={i <= Math.floor(rating) ? 'star' : i - 0.5 <= rating ? 'star-half' : 'star-outline'}
          size={size}
          color={Colors.amber}
          style={{ marginRight: 1 }}
        />
      ))}
      <Text style={[styles.rating, { fontSize: size - 1 }]}>{rating}</Text>
      {reviewCount !== undefined && (
        <Text style={[styles.count, { fontSize: size - 2 }]}>({reviewCount})</Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  row:    { flexDirection: 'row', alignItems: 'center', gap: 2 },
  rating: { fontWeight: '700', color: Colors.gray[700], marginLeft: 3 },
  count:  { color: Colors.gray[400], marginLeft: 1 },
})
