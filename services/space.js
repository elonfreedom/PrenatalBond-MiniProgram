const request = require('../utils/request')

/**
 * 创建宝宝空间
 * @param {object} data
 * @param {string} data.baby_name - 宝宝昵称
 * @param {string} data.due_date - 预产期
 */
const create = (data) => {
  return request.post('/spaces', data)
}

/**
 * 加入宝宝空间
 * @param {string} inviteCode - 邀请码
 */
const join = (inviteCode) => {
  return request.post('/spaces/join', { invite_code: inviteCode })
}

/**
 * 获取空间详情
 */
const getDetail = (spaceId) => {
  return request.get(`/spaces/${spaceId}`)
}

/**
 * 获取空间成员
 */
const getMembers = (spaceId) => {
  return request.get(`/spaces/${spaceId}/members`)
}

/**
 * 获取当前用户的空间
 */
const getMySpace = () => {
  return request.get('/spaces/my')
}

module.exports = {
  create,
  join,
  getDetail,
  getMembers,
  getMySpace
}
