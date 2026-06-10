import { Platform } from 'react-native'

export const Typography = {
  fontFamily: {
    regular: Platform.OS === 'ios' ? 'System' : 'sans-serif',
    medium:  Platform.OS === 'ios' ? 'System' : 'sans-serif-medium',
    bold:    Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  fontSize: {
    xs:   11,
    sm:   13,
    base: 15,
    md:   16,
    lg:   18,
    xl:   20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
  },
  lineHeight: {
    tight:  1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
}

export default Typography
