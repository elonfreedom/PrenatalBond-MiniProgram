const app = getApp()

/**
 * 微信登录
 */
const wxLogin = () => {
  return new Promise((resolve, reject) => {
    wx.login({
      success(res) {
        if (res.code) {
          resolve(res.code)
        } else {
          reject(new Error('登录失败'))
        }
      },
      fail(err) {
        reject(err)
      }
    })
  })
}

/**
 * 获取用户信息
 */
const getUserProfile = () => {
  return new Promise((resolve, reject) => {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success(res) {
        resolve(res.userInfo)
      },
      fail(err) {
        reject(err)
      }
    })
  })
}

/**
 * 保存 token
 */
const saveToken = (token) => {
  wx.setStorageSync('token', token)
  app.globalData.token = token
}

/**
 * 获取 token
 */
const getToken = () => {
  return app.globalData.token || wx.getStorageSync('token')
}

/**
 * 清除 token
 */
const clearToken = () => {
  wx.removeStorageSync('token')
  app.globalData.token = null
}

/**
 * 检查是否已登录
 */
const isLoggedIn = () => {
  return !!getToken()
}

/**
 * 检查是否已加入空间
 */
const hasJoinedSpace = () => {
  return !!wx.getStorageSync('spaceId')
}

/**
 * 保存空间 ID
 */
const saveSpaceId = (spaceId) => {
  wx.setStorageSync('spaceId', spaceId)
  app.globalData.spaceId = spaceId
}

/**
 * 获取空间 ID
 */
const getSpaceId = () => {
  return app.globalData.spaceId || wx.getStorageSync('spaceId')
}

module.exports = {
  wxLogin,
  getUserProfile,
  saveToken,
  getToken,
  clearToken,
  isLoggedIn,
  hasJoinedSpace,
  saveSpaceId,
  getSpaceId
}
