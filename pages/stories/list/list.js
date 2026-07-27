const storyService = require('../../../services/story')

Page({
  data: {
    category: '',
    stories: [],
    loading: true,
    page: 1,
    hasMore: true,
    categories: [
      { value: '', label: '全部' },
      { value: 'fairy_tale', label: '童话' },
      { value: 'fable', label: '寓言' },
      { value: 'bedtime', label: '睡前故事' }
    ]
  },

  onLoad() {
    this.loadStories()
  },

  async loadStories(reset = true) {
    if (reset) {
      this.setData({ page: 1, stories: [] })
    }
    this.setData({ loading: true })

    try {
      const params = {
        page: this.data.page,
        page_size: 20
      }
      if (this.data.category) params.category = this.data.category

      const res = await storyService.getList(params)
      const list = res.list || []

      this.setData({
        stories: reset ? list : [...this.data.stories, ...list],
        hasMore: list.length >= 20,
        loading: false
      })
    } catch (err) {
      console.error('加载故事失败:', err)
      this.setData({ loading: false })
    }
  },

  onCategoryTap(e) {
    const category = e.currentTarget.dataset.category
    this.setData({ category })
    this.loadStories()
  },

  onStoryTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/stories/detail/detail?id=${id}`
    })
  },

  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) {
      this.setData({ page: this.data.page + 1 })
      this.loadStories(false)
    }
  }
})
