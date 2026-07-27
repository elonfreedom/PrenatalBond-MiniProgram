const spaceService = require('../../../services/space')
const authUtil = require('../../../utils/auth')

Page({
  data: {
    mode: 'join', // join | invite
    inviteCode: '',
    spaceId: '',
    inputCode: '',
    loading: false,
    spaceInfo: null
  },

  onLoad(options) {
    if (options.mode === 'invite') {
      // 邀请模式：显示邀请码和二维码
      this.setData({
        mode: 'invite',
        inviteCode: options.inviteCode || '',
        spaceId: options.spaceId || ''
      })
      this.loadSpaceInfo()
    }
  },

  async loadSpaceInfo() {
    try {
      const info = await spaceService.getDetail(this.data.spaceId)
      this.setData({ spaceInfo: info })
    } catch (err) {
      console.error('获取空间信息失败:', err)
    }
  },

  onCodeInput(e) {
    this.setData({ inputCode: e.detail.value })
  },

  async onJoin() {
    const { inputCode } = this.data
    if (!inputCode || inputCode.length < 6) {
      wx.showToast({ title: '请输入正确的邀请码', icon: 'none' })
      return
    }

    if (this.data.loading) return
    this.setData({ loading: true })

    try {
      const result = await spaceService.join(inputCode)
      authUtil.saveSpaceId(result.space_id)

      wx.showToast({ title: '加入成功', icon: 'success' })

      setTimeout(() => {
        wx.switchTab({ url: '/pages/index/index' })
      }, 1000)

    } catch (err) {
      console.error('加入空间失败:', err)
      wx.showToast({ title: '加入失败，请检查邀请码', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  },

  onScanCode() {
    wx.scanCode({
      success: (res) => {
        try {
          const data = JSON.parse(res.result)
          if (data.invite_code) {
            this.setData({ inputCode: data.invite_code })
            this.onJoin()
          }
        } catch (e) {
          wx.showToast({ title: '无效的二维码', icon: 'none' })
        }
      }
    })
  },

  onCopyCode() {
    wx.setClipboardData({
      data: this.data.inviteCode,
      success: () => {
        wx.showToast({ title: '已复制', icon: 'success' })
      }
    })
  },

  onShareAppMessage() {
    return {
      title: '来和我一起给宝宝胎教吧',
      path: `/pages/space/join/join?inviteCode=${this.data.inviteCode}&mode=join`
    }
  },

  onEnter() {
    wx.switchTab({ url: '/pages/index/index' })
  }
})
