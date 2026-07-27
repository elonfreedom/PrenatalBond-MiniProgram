App({
  globalData: {
    userInfo: null,
    token: null,
    spaceId: null,
    baseUrl: 'https://api.prenatalbond.com/api/v1' // 生产环境
  },

  onLaunch() {
    // 检查登录状态
    const token = wx.getStorageSync('token')
    if (token) {
      this.globalData.token = token
    }

    // 检查是否已加入空间
    const spaceId = wx.getStorageSync('spaceId')
    if (spaceId) {
      this.globalData.spaceId = spaceId
    }
  }
})
