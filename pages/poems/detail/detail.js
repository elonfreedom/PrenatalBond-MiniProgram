const poemService = require('../../../services/poem')
const recordingService = require('../../../services/recording')

Page({
  data: {
    poem: null,
    loading: true,
    recording: false,
    tempFilePath: ''
  },

  onLoad(options) {
    if (options.id) {
      this.loadPoem(options.id)
    }
  },

  async loadPoem(id) {
    try {
      const poem = await poemService.getDetail(id)
      this.setData({ poem, loading: false })
    } catch (err) {
      console.error('加载诗词失败:', err)
      wx.showToast({ title: '加载失败', icon: 'none' })
      this.setData({ loading: false })
    }
  },

  onRecord() {
    wx.navigateTo({
      url: `/pages/record/record?poemId=${this.data.poem.id}&content=${encodeURIComponent(this.data.poem.title + ' - ' + this.data.poem.author)}`
    })
  },

  onShareAppMessage() {
    const { poem } = this.data
    if (!poem) return {}
    return {
      title: `${poem.title} - ${poem.author}`,
      path: `/pages/poems/detail/detail?id=${poem.id}`
    }
  }
})
