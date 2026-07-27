const recordingService = require('../../services/recording')
const dateUtil = require('../../utils/date')

Page({
  data: {
    recording: null,
    loading: true,
    liked: false
  },

  onLoad(options) {
    if (options.id) {
      this.loadRecording(options.id)
    }
  },

  async loadRecording(id) {
    try {
      const recording = await recordingService.getDetail(id)
      recording.formattedTime = dateUtil.format(recording.created_at, 'YYYY-MM-DD HH:mm')
      recording.formattedDuration = this.formatDuration(recording.duration)
      this.setData({
        recording,
        liked: recording.is_liked,
        loading: false
      })
    } catch (err) {
      console.error('获取录音失败:', err)
      wx.showToast({ title: '加载失败', icon: 'none' })
      this.setData({ loading: false })
    }
  },

  formatDuration(seconds) {
    if (!seconds) return '0s'
    if (seconds < 60) return `${seconds}s`
    const min = Math.floor(seconds / 60)
    const sec = seconds % 60
    return sec > 0 ? `${min}m${sec}s` : `${min}m`
  },

  async onLike() {
    if (this.data.liked) return
    try {
      await recordingService.like(this.data.recording.id)
      this.setData({
        liked: true,
        'recording.like_count': (this.data.recording.like_count || 0) + 1
      })
      wx.showToast({ title: '已点赞', icon: 'success' })
    } catch (err) {
      console.error('点赞失败:', err)
    }
  },

  onReaction(e) {
    const reaction = e.currentTarget.dataset.value
    recordingService.react(this.data.recording.id, reaction).then(() => {
      this.setData({ 'recording.fetal_response': reaction })
      wx.showToast({ title: '已标记', icon: 'success' })
    })
  },

  onShare() {
    wx.showModal({
      title: '分享给伴侣',
      content: '确定要将这段录音分享给伴侣吗？',
      success: (res) => {
        if (res.confirm) {
          recordingService.share(this.data.recording.id).then(() => {
            wx.showToast({ title: '已分享', icon: 'success' })
          })
        }
      }
    })
  }
})
