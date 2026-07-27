Component({
  properties: {
    content: { type: String, value: '' },
    category: { type: String, value: '' },
    week: { type: Number, value: 0 }
  },

  data: {
    categoryIcon: '',
    categoryName: ''
  },

  lifetimes: {
    attached() {
      this.updateCategory()
    }
  },

  observers: {
    'category': function() {
      this.updateCategory()
    }
  },

  methods: {
    updateCategory() {
      const categories = {
        'mood': { icon: '💭', name: '心情分享' },
        'chat': { icon: '💬', name: '日常对话' },
        'song': { icon: '🎵', name: '唱首歌' },
        'story': { icon: '📖', name: '讲故事' },
        'poem': { icon: '📝', name: '读诗词' }
      }
      const cat = categories[this.properties.category] || { icon: '✨', name: '今日互动' }
      this.setData({
        categoryIcon: cat.icon,
        categoryName: cat.name
      })
    },

    onTap() {
      this.triggerEvent('tap')
    }
  }
})
