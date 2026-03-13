const API_BASE = 'https://your-server.com/api'

App<IAppOption>({
  globalData: {
    userInfo: {},
    openId: '',
    apiBase: API_BASE,
  },

  onLaunch(options) {
    if (options?.query?.ref) {
      this.globalData.referrer = options.query.ref
    }
    this.login()
  },

  login() {
    wx.login({
      success: (res) => {
        if (!res.code) return
        wx.request({
          url: `${API_BASE}/login`,
          method: 'POST',
          data: { code: res.code, referrer: this.globalData.referrer || '' },
          success: (resp: WechatMiniprogram.RequestSuccessCallbackResult) => {
            const data = resp.data as { open_id?: string; free_count?: number }
            if (data?.open_id) {
              this.globalData.openId = data.open_id
              this.globalData.freeCount = data.free_count
            }
          },
        })
      },
    })
  },
})
