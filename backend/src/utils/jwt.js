import jwt from 'jsonwebtoken'

export const signAccessToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })

export const signRefreshToken = (id) =>
  jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN })

export const sendTokenResponse = (user, statusCode, res) => {
  const accessToken  = signAccessToken(user._id)
  const refreshToken = signRefreshToken(user._id)

  // Strip password from response
  const userData = user.toObject ? user.toObject() : { ...user }
  delete userData.password

  res.status(statusCode).json({
    success: true,
    accessToken,
    refreshToken,
    user: userData,
  })
}
