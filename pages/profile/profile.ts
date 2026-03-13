Page({
  data: {
    name: '',
    gender: '',
    age: '',
    zodiacIndex: -1,
    zodiacList: [
      '白羊座', '金牛座', '双子座', '巨蟹座',
      '狮子座', '处女座', '天秤座', '天蝎座',
      '射手座', '摩羯座', '水瓶座', '双鱼座',
    ],
    occupation: '',
    isFormValid: false,
  },

  onLoad(options: Record<string, string | undefined>) {
    if (options.name) {
      this.setData({ name: decodeURIComponent(options.name) })
    }
  },

  onGenderTap(e: WechatMiniprogram.TouchEvent) {
    this.setData({ gender: e.currentTarget.dataset.value as string })
    this.checkFormValid()
  },

  onAgeInput(e: WechatMiniprogram.Input) {
    this.setData({ age: e.detail.value.trim() })
    this.checkFormValid()
  },

  onZodiacChange(e: WechatMiniprogram.PickerChange) {
    this.setData({ zodiacIndex: parseInt(e.detail.value as string, 10) })
    this.checkFormValid()
  },

  onOccupationInput(e: WechatMiniprogram.Input) {
    this.setData({ occupation: e.detail.value.trim() })
    this.checkFormValid()
  },

  checkFormValid() {
    const { gender, age, zodiacIndex, occupation } = this.data
    const valid = gender && age && zodiacIndex >= 0 && occupation
    this.setData({ isFormValid: !!valid })
  },

  onConfirm() {
    const { gender, age, zodiacIndex, occupation } = this.data
    if (!gender) {
      wx.showToast({ title: '请选择性别', icon: 'none' })
      return
    }
    if (!age) {
      wx.showToast({ title: '请输入年龄', icon: 'none' })
      return
    }
    if (zodiacIndex < 0) {
      wx.showToast({ title: '请选择星座', icon: 'none' })
      return
    }
    if (!occupation) {
      wx.showToast({ title: '请输入职业', icon: 'none' })
      return
    }

    const { name, zodiacList } = this.data
    const params = [
      `name=${encodeURIComponent(name)}`,
      `gender=${encodeURIComponent(gender)}`,
      `age=${encodeURIComponent(age)}`,
      `zodiac=${encodeURIComponent(zodiacList[zodiacIndex])}`,
      `occupation=${encodeURIComponent(occupation)}`,
    ].join('&')

    wx.navigateTo({
      url: `/pages/result/result?${params}`,
    })
  },
})
