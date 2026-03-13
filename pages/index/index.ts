const defaultAvatarUrl =
  'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
  data: {
    name: '',
    avatarUrl: defaultAvatarUrl,
  },

  onChooseAvatar(e: WechatMiniprogram.CustomEvent<{ avatarUrl: string }>) {
    const { avatarUrl } = e.detail
    this.setData({ avatarUrl:avatarUrl })
    const app = getApp<IAppOption>()
    app.globalData.userInfo = app.globalData.userInfo || {}
    app.globalData.userInfo.avatarUrl = avatarUrl
  },

  onNameInput(e: WechatMiniprogram.Input) {
    this.setData({ name: e.detail.value.trim() })
  },

  onConfirm(e: WechatMiniprogram.FormSubmit) {
    const nickname =
      (e.detail.value && (e.detail.value as Record<string, string>).nickname) ||
      this.data.name
    if (nickname) {
      this.setData({ name: nickname.trim() })
    }

    if (!this.data.name) {
      wx.showToast({ title: '请输入昵称', icon: 'none' })
      return
    }

    const app = getApp<IAppOption>()
    app.globalData.userInfo = app.globalData.userInfo || {}
    app.globalData.userInfo.nickName = this.data.name
    app.globalData.userInfo.avatarUrl = this.data.avatarUrl

    wx.navigateTo({
      url: `/pages/profile/profile?name=${encodeURIComponent(this.data.name)}`,
    })
  },
})
