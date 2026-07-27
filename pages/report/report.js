const reportService = require('../../services/report')
const dateUtil = require('../../utils/date')

Page({
  data: {
    report: null,
    loading: true
  },

  onLoad() {
    this.loadReport()
  },

  async loadReport() {
    this.setData({ loading: true })
    try {
      const report = await reportService.getLatestReport()
      if (report) {
        report.father_pct = report.total_duration > 0
          ? Math.round((report.father_duration / report.total_duration) * 100)
          : 0
        report.mother_pct = 100 - report.father_pct
        report.total_minutes = Math.round(report.total_duration / 60)
      }
      this.setData({ report, loading: false })
    } catch (err) {
      console.error('加载周报失败:', err)
      this.setData({ loading: false })
    }
  },

  onShareAppMessage() {
    const { report } = this.data
    if (!report) return {}
    return {
      title: `这一周，我们和宝宝说了 ${report.total_minutes} 分钟话`,
      path: '/pages/index/index'
    }
  },

  onShareTimeline() {
    const { report } = this.data
    if (!report) return {}
    return {
      title: `这一周，我们和宝宝说了 ${report.total_minutes} 分钟话`
    }
  }
})
