const request = require('../utils/request')

/**
 * 获取上传预签名 URL
 */
const getUploadUrl = (data) => {
  return request.post('/recordings/upload-url', data)
}

/**
 * 创建录音记录
 * @param {object} data
 * @param {string} data.audio_url - 音频 URL
 * @param {number} data.duration - 时长（秒）
 * @param {string} data.type - 类型：daily_prompt | free_reply | poem | story
 * @param {number} data.prompt_id - 关联话术 ID
 * @param {number} data.poem_id - 关联诗词 ID
 * @param {number} data.story_id - 关联故事 ID
 */
const create = (data) => {
  return request.post('/recordings', data)
}

/**
 * 获取录音列表
 * @param {object} params
 * @param {number} params.page
 * @param {number} params.page_size
 * @param {string} params.type - 筛选类型
 */
const getList = (params = {}) => {
  return request.get('/recordings', params)
}

/**
 * 获取录音详情
 */
const getDetail = (id) => {
  return request.get(`/recordings/${id}`)
}

/**
 * 分享录音给伴侣
 */
const share = (id) => {
  return request.post(`/recordings/${id}/share`)
}

/**
 * 标记胎动反应
 * @param {string} id
 * @param {string} reaction - moved | no_reaction | uncertain
 */
const react = (id, reaction) => {
  return request.post(`/recordings/${id}/react`, { reaction })
}

/**
 * 点赞
 */
const like = (id) => {
  return request.post(`/recordings/${id}/like`)
}

/**
 * 获取伴侣录音列表
 */
const getPartnerRecordings = (params = {}) => {
  return request.get('/partner/recordings', params)
}

module.exports = {
  getUploadUrl,
  create,
  getList,
  getDetail,
  share,
  react,
  like,
  getPartnerRecordings
}
