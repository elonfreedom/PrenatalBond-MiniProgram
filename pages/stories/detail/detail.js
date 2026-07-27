const storyService = require('../../../services/story')

Page({
  data: {
    story: null,
    loading: true
  },

  onLoad(options) {
    if (options.id) {
      this.loadStory(options.id)
    }
  },

  async loadStory(id) {
    try {
      const story = await storyService.getDetail(id)
      this.setData({ story, loading: false })
    } catch (err) {
      console.error('加载故事失败:', err)
      wx.showToast({ title: '加载失败', icon: 'none' })
      this.setData({ loading: false })
    }
  },

  onRecord() {
    wx.navigateTo({
      url: `/pages/record/record?storyId=${this.data.story.id}&content=${encodeURIComponent(this.data.story.title)}`
    })
  },

  onShareAppMessage() {
    const { story } = this.data
    if (!story) return {}
    return {
      title: story.title,
      path: `/pages/stories/detail/detail?id=${story.id}`
    }
  }
})
