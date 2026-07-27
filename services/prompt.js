const request = require('../utils/request')

/**
 * 获取今日互动推荐
 */
const getToday = () => {
  return request.get('/prompts/today')
}

/**
 * 获取随机话术
 * @param {object} params
 * @param {string} params.category - 分类
 * @param {string} params.target_role - 目标角色
 */
const getRandom = (params = {}) => {
  return request.get('/prompts/random', params)
}

/**
 * 获取爸爸专区任务
 */
const getFatherTasks = () => {
  return request.get('/prompts/father-tasks')
}

module.exports = {
  getToday,
  getRandom,
  getFatherTasks
}
