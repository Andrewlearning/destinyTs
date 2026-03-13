interface IUserInfo {
  nickName?: string
  avatarUrl?: string
}

interface IGlobalData {
  userInfo: IUserInfo
  openId: string
  apiBase: string
  referrer?: string
  freeCount?: number
}

interface IAppOption {
  globalData: IGlobalData
  login(): void
}
