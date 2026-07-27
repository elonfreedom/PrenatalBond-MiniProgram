const spaceService = require('../../../services/space')
const authUtil = require('../../../utils/auth')

Page({
  data: {
    babyName: '',
    dueDate: '',
    minDate: '',
    loading: false
  },

  onLoad() {
    // 设置最小日期为今天
    const today = new Date()
    const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    this.setData({ minDate })
  },

  onBabyNameInput(e) {
    this.setData({ babyName: e.detail.value })
  },

  onDueDateChange(e) {
    this.setData({ dueDate: e.detail.value })
  },

  async onSubmit() {
    const { babyName, dueDate } = this.data

    if (!dueDate) {
      wx.showToast({ title: '请选择预产期', icon: 'none' })
      return
    }

    if (this.data.loading) return
    this.setData({ loading: true })

    try {
      const result = await spaceService.create({
        baby_name: babyName,
        due_date: dueDate
      })

      // 保存空间 ID
      authUtil.saveSpaceId(result.space_id)

      wx.showToast({ title: '创建成功', icon: 'success' })

      // 跳转到邀请页面
      setTimeout(() => {
        wx.redirectTo({
          url: `/pages/space/join/join?spaceId=${result.space_id}&inviteCode=${result.invite_code}&mode=invite`
        })
      }, 1000)

    } catch (err) {
      console.error('创建空间失败:', err)
      wx.showToast({ title: '创建失败，请重试', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  },

  onSkip() {
    // 跳过邀请，直接进入首页
    wx.switchTab({ url: '/pages/index/index' })
  }
})
