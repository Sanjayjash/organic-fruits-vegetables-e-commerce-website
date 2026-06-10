import { View, Text, StyleSheet } from 'react-native'
import Colors from '../../constants/colors'

const variants = {
  green:  { bg: Colors.primary[100], text: Colors.primary[700] },
  orange: { bg: Colors.accent[100],  text: Colors.accent[600]  },
  gray:   { bg: Colors.gray[100],    text: Colors.gray[600]    },
  red:    { bg: '#fee2e2',           text: '#dc2626'           },
}

export default function Badge({ label, type = 'green', size = 'sm' }) {
  const v = variants[type] || variants.green
  return (
    <View style={[styles.base, { backgroundColor: v.bg }, size === 'lg' && styles.lg]}>
      <Text style={[styles.text, { color: v.text }, size === 'lg' && styles.textLg]}>
        {label}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    alignSelf: 'flex-start',
  },
  lg: { paddingHorizontal: 12, paddingVertical: 5 },
  text: { fontSize: 11, fontWeight: '700' },
  textLg: { fontSize: 13 },
})
