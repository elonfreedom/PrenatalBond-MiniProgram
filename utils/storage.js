/**
 * 本地存储封装
 */

const set = (key, value) => {
  try {
    wx.setStorageSync(key, value)
    return true
  } catch (e) {
    console.error('存储失败:', key, e)
    return false
  }
}

const get = (key, defaultValue = null) => {
  try {
    const value = wx.getStorageSync(key)
    return value || defaultValue
  } catch (e) {
    console.error('读取失败:', key, e)
    return defaultValue
  }
}

const remove = (key) => {
  try {
    wx.removeStorageSync(key)
    return true
  } catch (e) {
    console.error('删除失败:', key, e)
    return false
  }
}

const clear = () => {
  try {
    wx.clearStorageSync()
    return true
  } catch (e) {
    console.error('清空失败:', e)
    return false
  }
}

module.exports = {
  set,
  get,
  remove,
  clear
}
