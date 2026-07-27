const request = require('../utils/request')

/**
 * 获取周报数据
 * @param {string} weekStart - 周起始日期
 */
const getWeeklyReport = (weekStart) => {
  return request.get('/weekly-report', { week_start: weekStart })
}

/**
 * 获取最新周报
 */
const getLatestReport = () => {
  return request.get('/weekly-report/latest')
}

/**
 * 获取周报历史列表
 */
const getReportList = (params = {}) => {
  return request.get('/weekly-report/list', params)
}

module.exports = {
  getWeeklyReport,
  getLatestReport,
  getReportList
}
