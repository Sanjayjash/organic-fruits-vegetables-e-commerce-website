import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native'
import Colors from '../../constants/colors'

export default function Button({
  children, onPress, variant = 'primary',
  size = 'md', loading = false, disabled = false, style, textStyle,
}) {
  const isDisabled = disabled || loading

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={[
        styles.base,
        styles[variant],
        styles[`size_${size}`],
        isDisabled && styles.disabled,
        style,
      ]}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? Colors.white : Colors.primary[600]} size="small" />
      ) : (
        <Text style={[styles.text, styles[`text_${variant}`], styles[`textSize_${size}`], textStyle]}>
          {children}
        </Text>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 99,
    gap: 6,
  },
  primary: {
    backgroundColor: Colors.primary[600],
    shadowColor: Colors.primary[700],
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.primary[600],
  },
  ghost: {
    backgroundColor: Colors.gray[100],
    borderRadius: 12,
  },
  danger: {
    backgroundColor: '#ef4444',
  },
  disabled: { opacity: 0.5 },

  size_sm: { paddingHorizontal: 14, paddingVertical: 8 },
  size_md: { paddingHorizontal: 20, paddingVertical: 13 },
  size_lg: { paddingHorizontal: 28, paddingVertical: 16 },

  text: { fontWeight: '700', letterSpacing: 0.2 },
  text_primary:   { color: Colors.white },
  text_secondary: { color: Colors.primary[600] },
  text_ghost:     { color: Colors.gray[700] },
  text_danger:    { color: Colors.white },

  textSize_sm: { fontSize: 13 },
  textSize_md: { fontSize: 15 },
  textSize_lg: { fontSize: 17 },
})
