/**
 * 孕周计算工具
 */

/**
 * 根据预产期计算当前孕周
 * @param {string} dueDate - 预产期，格式 'YYYY-MM-DD'
 * @returns {{ week: number, day: number, totalDays: number, trimester: number }}
 */
const calculateWeek = (dueDate) => {
  const due = new Date(dueDate)
  const now = new Date()

  // 孕期总共 280 天（40 周）
  const totalDays = 280
  const dueTime = due.getTime()

  // 计算距离预产期的天数
  const diffDays = Math.floor((dueTime - now) / 86400000)

  // 已经过去的天数
  const passedDays = totalDays - diffDays

  // 孕周
  const week = Math.floor(passedDays / 7)
  const day = passedDays % 7

  // 孕期阶段（1: 孕早期 1-12周, 2: 孕中期 13-27周, 3: 孕晚期 28-40周）
  let trimester = 1
  if (week >= 28) {
    trimester = 3
  } else if (week >= 13) {
    trimester = 2
  }

  return {
    week: Math.max(0, Math.min(42, week)),
    day: Math.max(0, day),
    totalDays: passedDays,
    trimester,
    isOverdue: diffDays < 0,
    daysUntilDue: diffDays
  }
}

/**
 * 获取孕期阶段描述
 */
const getTrimesterName = (trimester) => {
  const names = {
    1: '孕早期',
    2: '孕中期',
    3: '孕晚期'
  }
  return names[trimester] || ''
}

/**
 * 获取孕周描述文案
 */
const getWeekDescription = (week) => {
  const descriptions = {
    4: '宝宝现在像一颗芝麻那么大',
    8: '宝宝像一颗葡萄，开始有心跳了',
    12: '宝宝像一颗柠檬，可以握拳了',
    16: '宝宝像一个牛油果，开始能听到声音',
    20: '宝宝像一根香蕉，胎动越来越明显',
    24: '宝宝像一根玉米，听觉正在飞速发展',
    28: '宝宝像一个大茄子，可以睁开眼睛了',
    32: '宝宝像一个大南瓜，肺部正在成熟',
    36: '宝宝像一个大白菜，随时准备见面',
    40: '宝宝已经足月，期待与你相见'
  }

  // 找到最接近的描述
  const weeks = Object.keys(descriptions).map(Number).sort((a, b) => a - b)
  let closest = weeks[0]
  for (const w of weeks) {
    if (w <= week) closest = w
  }
  return descriptions[closest] || '宝宝正在健康成长'
}

/**
 * 计算距离预产期天数
 */
const daysUntilDue = (dueDate) => {
  const due = new Date(dueDate)
  const now = new Date()
  return Math.ceil((due - now) / 86400000)
}

module.exports = {
  calculateWeek,
  getTrimesterName,
  getWeekDescription,
  daysUntilDue
}
