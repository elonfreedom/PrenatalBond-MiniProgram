const poemService = require('../../../services/poem')

Page({
  data: {
    keyword: '',
    dynasty: '',
    poems: [],
    dynasties: [],
    loading: true,
    page: 1,
    hasMore: true
  },

  onLoad() {
    this.loadDynasties()
    this.searchPoems()
  },

  async loadDynasties() {
    try {
      const dynasties = await poemService.getDynasties()
      this.setData({ dynasties: dynasties || [] })
    } catch (err) {
      console.error('加载朝代失败:', err)
    }
  },

  async searchPoems(reset = true) {
    if (reset) {
      this.setData({ page: 1, poems: [] })
    }
    this.setData({ loading: true })

    try {
      const params = {
        page: this.data.page,
        page_size: 20
      }
      if (this.data.keyword) params.keyword = this.data.keyword
      if (this.data.dynasty) params.dynasty = this.data.dynasty

      const res = await poemService.search(params)
      const list = res.list || []

      this.setData({
        poems: reset ? list : [...this.data.poems, ...list],
        hasMore: list.length >= 20,
        loading: false
      })
    } catch (err) {
      console.error('搜索诗词失败:', err)
      this.setData({ loading: false })
    }
  },

  onSearchInput(e) {
    this.setData({ keyword: e.detail.value })
  },

  onSearch() {
    this.searchPoems()
  },

  onDynastyTap(e) {
    const dynasty = e.currentTarget.dataset.dynasty
    this.setData({ dynasty: this.data.dynasty === dynasty ? '' : dynasty })
    this.searchPoems()
  },

  onPoemTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/poems/detail/detail?id=${id}`
    })
  },

  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) {
      this.setData({ page: this.data.page + 1 })
      this.searchPoems(false)
    }
  }
})
