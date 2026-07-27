Component({
  properties: {
    src: { type: String, value: '' },
    title: { type: String, value: '' },
    duration: { type: Number, value: 0 },
    showTitle: { type: Boolean, value: true }
  },

  data: {
    playing: false,
    currentTime: 0,
    progress: 0,
    formattedTime: '00:00'
  },

  lifetimes: {
    attached() {
      this.audioCtx = wx.createInnerAudioContext()
      this.audioCtx.onPlay(() => {
        this.setData({ playing: true })
      })
      this.audioCtx.onPause(() => {
        this.setData({ playing: false })
      })
      this.audioCtx.onStop(() => {
        this.setData({ playing: false, currentTime: 0, progress: 0 })
      })
      this.audioCtx.onEnded(() => {
        this.setData({ playing: false, currentTime: 0, progress: 0 })
      })
      this.audioCtx.onTimeUpdate(() => {
        const current = this.audioCtx.currentTime
        const duration = this.audioCtx.duration || this.properties.duration
        const progress = duration > 0 ? (current / duration) * 100 : 0
        this.setData({
          currentTime: current,
          progress,
          formattedTime: this.formatTime(current)
        })
      })
      this.audioCtx.onError((err) => {
        console.error('音频播放错误:', err)
        wx.showToast({ title: '播放失败', icon: 'none' })
      })
    },
    detached() {
      if (this.audioCtx) {
        this.audioCtx.destroy()
      }
    }
  },

  observers: {
    'src': function(src) {
      if (src && this.audioCtx) {
        this.audioCtx.src = src
      }
    }
  },

  methods: {
    togglePlay() {
      if (!this.properties.src) return
      if (this.data.playing) {
        this.audioCtx.pause()
      } else {
        this.audioCtx.play()
      }
    },

    onSliderChange(e) {
      const value = e.detail.value
      const duration = this.audioCtx.duration || this.properties.duration
      const time = (value / 100) * duration
      this.audioCtx.seek(time)
    },

    formatTime(seconds) {
      const min = Math.floor(seconds / 60)
      const sec = Math.floor(seconds % 60)
      return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
    }
  }
})
