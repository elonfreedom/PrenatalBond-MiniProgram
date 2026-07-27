const promptService = require('../../services/prompt')
const recordingService = require('../../services/recording')
const spaceService = require('../../services/space')
const authUtil = require('../../utils/auth')
const pregnancyUtil = require('../../utils/pregnancy')

Page({
  data: {
    userInfo: null,
    pregnancyInfo: null,
    todayPrompt: null,
    recentRecordings: [],
    partnerOnline: false,
    loading: true
  },

  onLoad() {
    this.checkLogin()
  },

  onShow() {
    if (authUtil.isLoggedIn()) {
      this.loadData()
    }
  },

  checkLogin() {
    if (!authUtil.isLoggedIn()) {
      wx.redirectTo({ url: '/pages/login/login' })
      return
    }
    if (!authUtil.hasJoinedSpace()) {
      wx.redirectTo({ url: '/pages/space/create/create' })
      return
    }
  },

  async loadData() {
    this.setData({ loading: true })

    try {
      const spaceId = authUtil.getSpaceId()
      const userInfo = wx.getStorageSync('userInfo')

      // 并行加载数据
      const [spaceInfo, prompt, recordings] = await Promise.all([
        spaceService.getDetail(spaceId).catch(() => null),
        promptService.getToday().catch(() => null),
        recordingService.getList({ page: 1, page_size: 5 }).catch(() => ({ list: [] }))
      ])

      // 计算孕周
      let pregnancyInfo = null
      if (spaceInfo && spaceInfo.due_date) {
        pregnancyInfo = pregnancyUtil.calculateWeek(spaceInfo.due_date)
        pregnancyInfo.description = pregnancyUtil.getWeekDescription(pregnancyInfo.week)
      }

      this.setData({
        userInfo,
        pregnancyInfo,
        todayPrompt: prompt,
        recentRecordings: recordings.list || [],
        partnerOnline: spaceInfo ? spaceInfo.partner_online : false,
        loading: false
      })

    } catch (err) {
      console.error('加载数据失败:', err)
      this.setData({ loading: false })
    }
  },

  onPromptTap() {
    if (this.data.todayPrompt) {
      wx.navigateTo({
        url: `/pages/record/record?promptId=${this.data.todayPrompt.id}&content=${encodeURIComponent(this.data.todayPrompt.content)}`
      })
    }
  },

  onRecordingTap(e) {
    const { recording } = e.detail
    wx.navigateTo({
      url: `/pages/playback/playback?id=${recording.id}`
    })
  },

  onFreeRecord() {
    wx.navigateTo({ url: '/pages/record/record' })
  },

  goToPoems() {
    wx.switchTab({ url: '/pages/poems/list/list' })
  },

  goToPartner() {
    wx.navigateTo({ url: '/pages/partner/partner' })
  },

  onPullDownRefresh() {
    this.loadData().then(() => {
      wx.stopPullDownRefresh()
    })
  }
})
