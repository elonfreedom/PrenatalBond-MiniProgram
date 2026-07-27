Component({
  properties: {
    maxDuration: { type: Number, value: 30 },
    disabled: { type: Boolean, value: false }
  },

  data: {
    recording: false,
    timer: 0,
    formattedTimer: '00',
    animationClass: ''
  },

  lifetimes: {
    attached() {
      this.recorderManager = wx.getRecorderManager()
      this.recorderManager.onStart(() => {
        this.setData({ recording: true, animationClass: 'recording' })
        this.startTimer()
        this.triggerEvent('start')
      })
      this.recorderManager.onStop((res) => {
        this.setData({ recording: false, animationClass: '', timer: 0, formattedTimer: '00' })
        this.stopTimer()
        this.triggerEvent('stop', {
          tempFilePath: res.tempFilePath,
          duration: res.duration,
          fileSize: res.fileSize
        })
      })
      this.recorderManager.onError((err) => {
        console.error('录音错误:', err)
        this.setData({ recording: false, animationClass: '' })
        this.stopTimer()
        wx.showToast({ title: '录音失败', icon: 'none' })
        this.triggerEvent('error', err)
      })
    },
    detached() {
      this.stopTimer()
    }
  },

  methods: {
    onTouchStart() {
      if (this.properties.disabled) return
      this.recorderManager.start({
        duration: this.properties.maxDuration * 1000,
        sampleRate: 16000,
        numberOfChannels: 1,
        encodeBitRate: 48000,
        format: 'mp3'
      })
    },

    onTouchEnd() {
      if (!this.data.recording) return
      this.recorderManager.stop()
    },

    startTimer() {
      this.timerInterval = setInterval(() => {
        const timer = this.data.timer + 1
        if (timer >= this.properties.maxDuration) {
          this.recorderManager.stop()
          return
        }
        this.setData({
          timer,
          formattedTimer: String(timer).padStart(2, '0')
        })
      }, 1000)
    },

    stopTimer() {
      if (this.timerInterval) {
        clearInterval(this.timerInterval)
        this.timerInterval = null
      }
    }
  }
})
