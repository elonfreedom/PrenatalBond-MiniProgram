const dateUtil = require('../../utils/date')

Component({
  properties: {
    recording: { type: Object, value: {} }
  },

  data: {
    formattedTime: '',
    formattedDuration: ''
  },

  lifetimes: {
    attached() {
      this.formatData()
    }
  },

  observers: {
    'recording': function() {
      this.formatData()
    }
  },

  methods: {
    formatData() {
      const { recording } = this.properties
      if (!recording) return
      this.setData({
        formattedTime: dateUtil.fromNow(recording.created_at),
        formattedDuration: this.formatDuration(recording.duration)
      })
    },

    formatDuration(seconds) {
      if (!seconds) return '0s'
      if (seconds < 60) return `${seconds}s`
      const min = Math.floor(seconds / 60)
      const sec = seconds % 60
      return sec > 0 ? `${min}m${sec}s` : `${min}m`
    },

    onTap() {
      this.triggerEvent('tap', { recording: this.properties.recording })
    },

    onLike() {
      this.triggerEvent('like', { id: this.properties.recording.id })
    }
  }
})
