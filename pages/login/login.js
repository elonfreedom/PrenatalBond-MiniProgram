const authService = require('../../services/auth')
const authUtil = require('../../utils/auth')

Page({
  data: {
    loading: false
  },

  onLoad() {
    // 如果已登录，直接跳转首页
    if (authUtil.isLoggedIn()) {
      this.checkSpaceAndNavigate()
    }
  },

  async onLogin() {
    if (this.data.loading) return
    this.setData({ loading: true })

    try {
      // 获取微信登录 code
      const code = await authUtil.wxLogin()

      // 获取用户信息
      let userInfo = {}
      try {
        userInfo = await authUtil.getUserProfile()
      } catch (e) {
        console.log('用户拒绝授权，使用默认信息')
      }

      // 调用后端登录接口
      const result = await authService.wxLogin(code, userInfo)

      // 保存 token
      authUtil.saveToken(result.token)

      // 保存用户信息
      if (result.user) {
        wx.setStorageSync('userInfo', result.user)
      }

      // 保存空间 ID
      if (result.space_id) {
        authUtil.saveSpaceId(result.space_id)
      }

      wx.showToast({ title: '登录成功', icon: 'success' })

      // 跳转
      setTimeout(() => {
        this.checkSpaceAndNavigate()
      }, 1000)

    } catch (err) {
      console.error('登录失败:', err)
      wx.showToast({ title: '登录失败，请重试', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  },

  checkSpaceAndNavigate() {
    if (authUtil.hasJoinedSpace()) {
      wx.switchTab({ url: '/pages/index/index' })
    } else {
      wx.redirectTo({ url: '/pages/space/create/create' })
    }
  }
})
