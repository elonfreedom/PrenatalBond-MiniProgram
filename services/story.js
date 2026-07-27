const request = require('../utils/request')

/**
 * 获取故事列表
 * @param {object} params
 * @param {string} params.category - 分类筛选
 * @param {number} params.page
 * @param {number} params.page_size
 */
const getList = (params = {}) => {
  return request.get('/stories', params)
}

/**
 * 获取故事详情
 */
const getDetail = (id) => {
  return request.get(`/stories/${id}`)
}

/**
 * 获取推荐故事
 */
const getRecommended = () => {
  return request.get('/stories/recommended')
}

module.exports = {
  getList,
  getDetail,
  getRecommended
}
