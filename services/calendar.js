const request = require('../utils/request')

/**
 * 获取互动日历
 * @param {object} params
 * @param {number} params.year
 * @param {number} params.month
 */
const getCalendar = (params) => {
  return request.get('/calendar', params)
}

/**
 * 获取互动统计
 */
const getStats = () => {
  return request.get('/calendar/stats')
}

/**
 * 获取连续打卡天数
 */
const getStreak = () => {
  return request.get('/calendar/streak')
}

module.exports = {
  getCalendar,
  getStats,
  getStreak
}
