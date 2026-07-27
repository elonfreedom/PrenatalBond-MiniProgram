const request = require('../utils/request')

/**
 * 搜索古诗词
 * @param {object} params
 * @param {string} params.keyword - 搜索关键词
 * @param {string} params.dynasty - 朝代筛选
 * @param {string} params.author - 作者筛选
 * @param {string} params.mood - 情感筛选
 * @param {number} params.page
 * @param {number} params.page_size
 */
const search = (params = {}) => {
  return request.get('/poems', params)
}

/**
 * 获取诗词详情
 */
const getDetail = (id) => {
  return request.get(`/poems/${id}`)
}

/**
 * 获取推荐诗词
 */
const getRecommended = () => {
  return request.get('/poems/recommended')
}

/**
 * 获取朝代列表
 */
const getDynasties = () => {
  return request.get('/poems/dynasties')
}

module.exports = {
  search,
  getDetail,
  getRecommended,
  getDynasties
}
