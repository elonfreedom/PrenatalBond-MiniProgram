const authService = require('../../services/auth')
const spaceService = require('../../services/space')
const authUtil = require('../../utils/auth')
const pregnancyUtil = require('../../utils/pregnancy')

Page({
  data: {
    userInfo: null,
    spaceInfo: null,
    pregnancyInfo: null,
    stats: null,
    loading: true
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  async loadData() {
    this.setData({ loading: true })
    try {
      const [profile, spaceInfo] = await Promise.all([
        authService.getProfile().catch(() => null),
        spaceService.getDetail(authUtil.getSpaceId()).catch(() => null)
      ])

      let pregnancyInfo = null
      if (spaceInfo && spaceInfo.due_date) {
        pregnancyInfo = pregnancyUtil.calculateWeek(spaceInfo.due_date)
      }

      this.setData({
        userInfo: profile || wx.getStorageSync('userInfo'),
        spaceInfo,
        pregnancyInfo,
        loading: false
      })
    } catch (err) {
      console.error('加载数据失败:', err)
      this.setData({ loading: false })
    }
  },

  onEditProfile() {
    wx.navigateTo({ url: '/pages/profile/edit' })
  },

  onInvitePartner() {
    if (this.data.spaceInfo) {
      wx.navigateTo({
        url: `/pages/space/join/join?spaceId=${this.data.spaceInfo.id}&inviteCode=${this.data.spaceInfo.invite_code}&mode=invite`
      })
    }
  },

  onViewReport() {
    wx.navigateTo({ url: '/pages/report/report' })
  },

  onLogout() {
    wx.showModal({
      title: '确认退出',
      content: '退出后需要重新登录',
      success: (res) => {
        if (res.confirm) {
          authUtil.clearToken()
          wx.removeStorageSync('userInfo')
          wx.removeStorageSync('spaceId')
          wx.redirectTo({ url: '/pages/login/login' })
        }
      }
    })
  }
})
