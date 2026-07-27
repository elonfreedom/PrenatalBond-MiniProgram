const dateUtil = require('../../utils/date')

Component({
  properties: {
    year: { type: Number, value: new Date().getFullYear() },
    month: { type: Number, value: new Date().getMonth() + 1 },
    records: { type: Array, value: [] }
  },

  data: {
    days: [],
    weekDays: ['日', '一', '二', '三', '四', '五', '六'],
    today: ''
  },

  lifetimes: {
    attached() {
      this.setData({ today: dateUtil.today() })
      this.buildCalendar()
    }
  },

  observers: {
    'year, month, records': function() {
      this.buildCalendar()
    }
  },

  methods: {
    buildCalendar() {
      const { year, month, records } = this.properties
      const daysInMonth = dateUtil.getDaysInMonth(year, month)
      const firstDay = dateUtil.getFirstDayOfMonth(year, month)

      const days = []

      // 填充上月空白
      for (let i = 0; i < firstDay; i++) {
        days.push({ day: '', empty: true })
      }

      // 填充本月日期
      for (let i = 1; i <= daysInMonth; i++) {
        const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(i).padStart(2, '0')}`
        const record = records.find(r => r.date === dateStr)
        days.push({
          day: i,
          date: dateStr,
          empty: false,
          isToday: dateStr === this.data.today,
          motherDone: record ? record.mother_done : false,
          fatherDone: record ? record.father_done : false,
          bothDone: record ? (record.mother_done && record.father_done) : false
        })
      }

      this.setData({ days })
    },

    prevMonth() {
      let { year, month } = this.properties
      month--
      if (month < 1) {
        month = 12
        year--
      }
      this.triggerEvent('monthChange', { year, month })
    },

    nextMonth() {
      let { year, month } = this.properties
      month++
      if (month > 12) {
        month = 1
        year++
      }
      this.triggerEvent('monthChange', { year, month })
    },

    onDayTap(e) {
      const { date } = e.currentTarget.dataset
      if (date) {
        this.triggerEvent('dayTap', { date })
      }
    }
  }
})
