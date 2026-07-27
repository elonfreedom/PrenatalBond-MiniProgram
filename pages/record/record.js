const recordingService = require('../../services/recording')
const authUtil = require('../../utils/auth')

Page({
  data: {
    promptId: null,
    promptContent: '',
    tempFilePath: '',
    duration: 0,
    recorded: false,
    playing: false,
    fetalResponse: '',
    sharing: false,
    saving: false
  },

  onLoad(options) {
    if (options.promptId) {
      this.setData({
        promptId: options.promptId,
        promptContent: decodeURIComponent(options.content || '')
      })
    }
  },

  onRecordStart() {
    this.setData({ recorded: false, tempFilePath: '', duration: 0 })
  },

  onRecordStop(e) {
    const { tempFilePath, duration } = e.detail
    this.setData({
      tempFilePath,
      duration: Math.floor(duration / 1000),
      recorded: true
    })
  },

  onRecordError(e) {
    console.error('录音失败:', e.detail)
    wx.showToast({ title: '录音失败，请重试', icon: 'none' })
  },

  onPreviewPlay() {
    if (!this.data.tempFilePath) return
    const audioCtx = wx.createInnerAudioContext()
    audioCtx.src = this.data.tempFilePath
    audioCtx.play()
    this.setData({ playing: true })
    audioCtx.onEnded(() => {
      this.setData({ playing: false })
      audioCtx.destroy()
    })
    audioCtx.onError(() => {
      this.setData({ playing: false })
      audioCtx.destroy()
    })
  },

  onFetalResponse(e) {
    this.setData({ fetalResponse: e.currentTarget.dataset.value })
  },

  onReRecord() {
    this.setData({
      recorded: false,
      tempFilePath: '',
      duration: 0,
      fetalResponse: ''
    })
  },

  async onSave() {
    if (this.data.saving) return
    this.setData({ saving: true })

    try {
      // 1. 获取上传 URL
      const uploadData = await recordingService.getUploadUrl({
        type: this.data.promptId ? 'daily_prompt' : 'free_reply',
        duration: this.data.duration
      })

      // 2. 上传音频文件
      await new Promise((resolve, reject) => {
        wx.uploadFile({
          url: uploadData.upload_url,
          filePath: this.data.tempFilePath,
          name: 'file',
          success: (res) => resolve(res),
          fail: (err) => reject(err)
        })
      })

      // 3. 创建录音记录
      await recordingService.create({
        audio_url: uploadData.file_url,
        duration: this.data.duration,
        type: this.data.promptId ? 'daily_prompt' : 'free_reply',
        prompt_id: this.data.promptId,
        fetal_response: this.data.fetalResponse || null
      })

      wx.showToast({ title: '保存成功', icon: 'success' })

      setTimeout(() => {
        wx.navigateBack()
      }, 1500)

    } catch (err) {
      console.error('保存失败:', err)
      wx.showToast({ title: '保存失败，请重试', icon: 'none' })
    } finally {
      this.setData({ saving: false })
    }
  },

  async onShare() {
    if (this.data.sharing) return
    this.setData({ sharing: true })

    try {
      // 先保存
      await this.onSave()

      // 分享给伴侣
      // 实际实现在保存成功后自动触发
      wx.showToast({ title: '已分享给伴侣', icon: 'success' })

    } catch (err) {
      console.error('分享失败:', err)
      wx.showToast({ title: '分享失败，请重试', icon: 'none' })
    } finally {
      this.setData({ sharing: false })
    }
  }
})
