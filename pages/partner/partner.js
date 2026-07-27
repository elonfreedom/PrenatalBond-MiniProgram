const recordingService = require('../../services/recording')
const spaceService = require('../../services/space')
const authUtil = require('../../utils/auth')
const dateUtil = require('../../utils/date')

Page({
  data: {
    partnerInfo: null,
    recordings: [],
    loading: true,
    page: 1,
    hasMore: true
  },

  onLoad() {
    this.loadData()
  },

  async loadData() {
    this.setData({ loading: true, page: 1 })
    try {
      const spaceId = authUtil.getSpaceId()
      const [spaceInfo, recordingsRes] = await Promise.all([
        spaceService.getDetail(spaceId).catch(() => null),
        recordingService.getPartnerRecordings({ page: 1, page_size: 20 }).catch(() => ({ list: [] }))
      ])

      this.setData({
        partnerInfo: spaceInfo ? spaceInfo.partner : null,
        recordings: recordingsRes.list || [],
        hasMore: (recordingsRes.list || []).length >= 20,
        loading: false
      })
    } catch (err) {
      console.error('加载数据失败:', err)
      this.setData({ loading: false })
    }
  },

  async loadMore() {
    if (!this.data.hasMore || this.data.loading) return
    const nextPage = this.data.page + 1
    this.setData({ loading: true })

    try {
      const res = await recordingService.getPartnerRecordings({
        page: nextPage,
        page_size: 20
      })
      const list = res.list || []
      this.setData({
        recordings: [...this.data.recordings, ...list],
        page: nextPage,
        hasMore: list.length >= 20,
        loading: false
      })
    } catch (err) {
      this.setData({ loading: false })
    }
  },

  onRecordingTap(e) {
    const { recording } = e.detail
    wx.navigateTo({
      url: `/pages/playback/playback?id=${recording.id}`
    })
  },

  onLike(e) {
    const { id } = e.detail
    recordingService.like(id).then(() => {
      const recordings = this.data.recordings.map(r => {
        if (r.id === id) {
          return { ...r, is_liked: true, like_count: (r.like_count || 0) + 1 }
        }
        return r
      })
      this.setData({ recordings })
    })
  },

  onReachBottom() {
    this.loadMore()
  },

  onPullDownRefresh() {
    this.loadData().then(() => {
      wx.stopPullDownRefresh()
    })
  }
})
