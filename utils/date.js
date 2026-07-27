/**
 * 日期工具函数
 */

/**
 * 格式化日期
 * @param {Date|string|number} date
 * @param {string} format - 格式模板，如 'YYYY-MM-DD HH:mm:ss'
 * @returns {string}
 */
const format = (date, format = 'YYYY-MM-DD') => {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')

  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

/**
 * 获取今天日期字符串
 */
const today = () => {
  return format(new Date(), 'YYYY-MM-DD')
}

/**
 * 获取相对时间描述
 * @param {Date|string|number} date
 * @returns {string}
 */
const fromNow = (date) => {
  const d = new Date(date)
  const now = new Date()
  const diff = now - d

  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  return format(d, 'MM-DD')
}

/**
 * 获取本周起止日期
 */
const getWeekRange = () => {
  const now = new Date()
  const day = now.getDay() || 7
  const start = new Date(now)
  start.setDate(now.getDate() - day + 1)
  const end = new Date(start)
  end.setDate(start.getDate() + 6)

  return {
    start: format(start, 'YYYY-MM-DD'),
    end: format(end, 'YYYY-MM-DD')
  }
}

/**
 * 获取某月天数
 */
const getDaysInMonth = (year, month) => {
  return new Date(year, month, 0).getDate()
}

/**
 * 获取某月第一天是星期几（0-6，0是周日）
 */
const getFirstDayOfMonth = (year, month) => {
  return new Date(year, month - 1, 1).getDay()
}

module.exports = {
  format,
  today,
  fromNow,
  getWeekRange,
  getDaysInMonth,
  getFirstDayOfMonth
}
