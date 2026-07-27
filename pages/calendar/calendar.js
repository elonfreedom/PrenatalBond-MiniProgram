const calendarService = require('../../services/calendar')

Page({
  data: {
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    records: [],
    stats: null,
    streak: 0,
    loading: true
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  async loadData() {
    this.setData({ loading: true })
    try {
      const [calendarRes, statsRes, streakRes] = await Promise.all([
        calendarService.getCalendar({ year: this.data.year, month: this.data.month }).catch(() => []),
        calendarService.getStats().catch(() => null),
        calendarService.getStreak().catch(() => ({ streak: 0 }))
      ])

      this.setData({
        records: calendarRes || [],
        stats: statsRes,
        streak: streakRes.streak || 0,
        loading: false
      })
    } catch (err) {
      console.error('加载数据失败:', err)
      this.setData({ loading: false })
    }
  },

  onMonthChange(e) {
    const { year, month } = e.detail
    this.setData({ year, month })
    this.loadData()
  },

  onDayTap(e) {
    const { date } = e.detail
    // 可以跳转到当天的录音详情
    console.log('点击日期:', date)
  }
})
