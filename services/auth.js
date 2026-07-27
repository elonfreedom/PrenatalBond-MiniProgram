const request = require('../utils/request')

/**
 * 微信登录
 * @param {string} code - wx.login 获取的 code
 * @param {object} userInfo - 用户信息（昵称、头像）
 */
const wxLogin = (code, userInfo = {}) => {
  return request.post('/auth/wx-login', {
    code,
    nickname: userInfo.nickName,
    avatar_url: userInfo.avatarUrl,
    gender: userInfo.gender
  })
}

/**
 * 获取用户信息
 */
const getProfile = () => {
  return request.get('/user/profile')
}

/**
 * 更新用户信息
 */
const updateProfile = (data) => {
  return request.put('/user/profile', data)
}

module.exports = {
  wxLogin,
  getProfile,
  updateProfile
}
