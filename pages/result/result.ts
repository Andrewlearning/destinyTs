interface Career {
  name: string
  emoji: string
  desc: string
}

const careerPool: Career[] = [
  { name: '星际探险家', emoji: '🚀', desc: '你天生充满好奇心，注定要探索未知的宇宙边界。你的勇气和智慧将带领人类走向星辰大海，在浩瀚宇宙中发现新的文明。' },
  { name: '时间旅行顾问', emoji: '⏳', desc: '你拥有超越常人的时间感知力，能够洞察过去与未来的联系。你将帮助人们理解时间的奥秘，成为连接不同时代的桥梁。' },
  { name: '梦境建筑师', emoji: '🏰', desc: '你的想象力无与伦比，能在梦境中构建令人叹为观止的世界。你设计的每一个梦境都是一件艺术品，让人们在睡眠中获得灵感。' },
  { name: '美食炼金术士', emoji: '🧪', desc: '你对味觉的敏感度超越常人，能将平凡食材转化为令人惊叹的美食。你的每一道菜都是一次化学与艺术的完美融合。' },
  { name: '数字灵魂画师', emoji: '🎨', desc: '你有捕捉灵魂的天赋，能将人们内心深处的情感转化为震撼人心的数字画作。你的作品将在虚拟与现实之间架起桥梁。' },
  { name: '城市情绪调音师', emoji: '🎵', desc: '你能感知城市的脉搏与情绪，通过调整城市的声音景观来影响市民的心情。你让每座城市都有了自己独特的情感旋律。' },
  { name: '记忆修复师', emoji: '🧠', desc: '你拥有修复和重塑记忆的神奇能力，帮助人们找回失去的珍贵回忆。你的工作让无数人重新感受到生活中被遗忘的温暖。' },
  { name: '运气分析师', emoji: '🍀', desc: '你能精准分析和预测运气的走向，帮助人们在关键时刻做出最佳选择。你的存在证明了运气不仅是偶然，更是一门科学。' },
  { name: '平行世界导游', emoji: '🌌', desc: '你能感知平行世界的存在，并引导人们窥探另一个自己的生活。你的工作让人们理解每个选择背后的无限可能。' },
  { name: '情感翻译官', emoji: '💬', desc: '你天生具备超强的共情能力，能将复杂的情感精确翻译成所有人都能理解的语言。你是人际关系的润滑剂，世界因你而更温暖。' },
  { name: '灵感猎人', emoji: '💡', desc: '你拥有从万物中捕获灵感的天赋，能在最平凡的事物中发现不平凡。你收集的灵感将点燃无数创造者心中的火焰。' },
  { name: '宇宙园丁', emoji: '🌱', desc: '你有与植物沟通的神秘能力，能在任何环境中培育出奇异的生命。你的花园横跨星际，为荒芜的星球带去绿色与希望。' },
  { name: '量子心理咨询师', emoji: '🔮', desc: '你能同时理解一个人所有可能的心理状态，提供跨越维度的心理指导。你的咨询让人们不仅了解现在的自己，还能接纳所有可能的自己。' },
  { name: '社交能量调配师', emoji: '⚡', desc: '你能感知并调节人与人之间的社交能量场，让每一次社交互动都达到最佳状态。你是派对的灵魂，团队的催化剂。' },
  { name: '故事考古学家', emoji: '📜', desc: '你能从历史的碎片中还原被遗忘的故事，让沉睡的传说重见天日。你的发现改写了人们对历史的认知，每一个故事都是一次穿越时空的旅行。' },
]

const detailPool: string[] = [
  '你的性格中蕴含着强大的领导力和决断力。在未来的5年里，你将迎来职业生涯的重大转折点。你的直觉和分析能力的结合，使你能在复杂局面中找到最优解。建议你多关注跨领域的知识积累，这将为你打开全新的职业通道。你的社交能力将成为你最大的职业资本，善加利用将使你如虎添翼。',
  '你拥有罕见的创造力与执行力的平衡，这在职场中极为珍贵。你的星座特质赋予了你超越常人的感知力，能够捕捉到他人忽略的机遇。未来三年内，一次看似偶然的际遇将彻底改变你的职业轨迹。保持开放的心态，拥抱变化，你会发现自己的潜力远超想象。你的命定职业将让你实现精神与物质的双重满足。',
  '根据你的个人特质分析，你属于极少数能够将热情转化为专业能力的人。你的年龄段正处于职业黄金期，抓住未来2-3年的窗口期至关重要。你的当前职业经历为你积累了宝贵的软技能，这些技能将在你的命定职业中发挥关键作用。建议你开始建立个人品牌，这将成为你未来事业的核心竞争力。',
  '你的命运线显示，你具有极强的适应能力和学习能力。你能够在不确定性中保持冷静，这是成功者的关键特质。你的星座赋予了你天然的亲和力，使你能在团队中发挥粘合剂的作用。未来的职业道路上，你将面临一个重要选择——稳定与冒险之间，勇敢选择后者。你的命定职业虽然非传统，但将为你带来前所未有的成就感。',
  '深度分析显示，你的内在驱动力来自于对意义和价值的追求，而非单纯的物质回报。这使你在命定职业上具有天然的优势——因为真正的热爱会让你持续投入并超越同行。你的性格中有一种独特的坚韧，即使面对挫折也能快速恢复。建议你寻找一位导师或伙伴，这将加速你向命定职业转型的过程。你的未来充满光明。',
]

function generateCareer(
  name: string,
  gender: string,
  age: string,
  zodiac: string,
  occupation: string,
): Career {
  let seed = 0
  for (let i = 0; i < name.length; i++) {
    seed += name.charCodeAt(i)
  }
  seed += parseInt(age, 10) * 7
  seed += zodiac.length * 13
  seed += occupation.length * 17
  seed += gender === '男' ? 3 : 7
  seed += new Date().getDate()

  const index = seed % careerPool.length
  return careerPool[index]
}

function generateDetail(
  name: string,
  gender: string,
  zodiac: string,
  careerName: string,
): string {
  let seed = 0
  for (let i = 0; i < name.length; i++) {
    seed += name.charCodeAt(i) * (i + 1)
  }
  seed += careerName.length * 11
  seed += gender === '男' ? 5 : 9
  seed += zodiac.length * 23
  const index = seed % detailPool.length
  return detailPool[index]
}

function drawQRCode(ctx: WechatMiniprogram.CanvasContext, size: number): void {
  const moduleCount = 21
  const moduleSize = size / moduleCount

  ctx.setFillStyle('#FFFFFF')
  ctx.fillRect(0, 0, size, size)

  function drawFinderPattern(startX: number, startY: number): void {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBlack =
          r === 0 || r === 6 || c === 0 || c === 6 ||
          (r >= 2 && r <= 4 && c >= 2 && c <= 4)
        ctx.setFillStyle(isBlack ? '#6C5CE7' : '#FFFFFF')
        ctx.fillRect(
          (startX + c) * moduleSize,
          (startY + r) * moduleSize,
          moduleSize,
          moduleSize,
        )
      }
    }
  }

  drawFinderPattern(0, 0)
  drawFinderPattern(moduleCount - 7, 0)
  drawFinderPattern(0, moduleCount - 7)

  const pseudoRandom = (x: number, y: number): boolean =>
    ((x * 17 + y * 31 + 7) % 10) > 4

  for (let r = 0; r < moduleCount; r++) {
    for (let c = 0; c < moduleCount; c++) {
      const inFinder1 = r < 8 && c < 8
      const inFinder2 = r < 8 && c > moduleCount - 9
      const inFinder3 = r > moduleCount - 9 && c < 8
      if (inFinder1 || inFinder2 || inFinder3) continue

      if (pseudoRandom(r, c)) {
        ctx.setFillStyle('#6C5CE7')
        ctx.fillRect(c * moduleSize, r * moduleSize, moduleSize, moduleSize)
      }
    }
  }

  ctx.draw()
}

interface FreeCountResponse {
  free_count?: number
}

interface FreeTrialResponse {
  success?: boolean
  free_count?: number
  message?: string
}

interface PayCreateResponse {
  pay_params?: {
    timeStamp: string
    nonceStr: string
    package: string
    signType: 'MD5' | 'HMAC-SHA256'
    paySign: string
  }
}

Page({
  data: {
    name: '',
    gender: '',
    age: '',
    zodiac: '',
    occupation: '',
    careerName: '',
    careerDesc: '',
    resultEmoji: '',
    avatarUrl: '',
    freeCount: 0,
    showDetail: false,
    detailAnalysis: '',
  },

  onLoad(options: Record<string, string | undefined>) {
    const name = decodeURIComponent(options.name || '')
    const gender = decodeURIComponent(options.gender || '')
    const age = decodeURIComponent(options.age || '')
    const zodiac = decodeURIComponent(options.zodiac || '')
    const occupation = decodeURIComponent(options.occupation || '')

    const career = generateCareer(name, gender, age, zodiac, occupation)
    const app = getApp<IAppOption>()
    const userInfo = app.globalData.userInfo || {}
    const freeCount = app.globalData.freeCount || 0

    this.setData({
      name,
      gender,
      age,
      zodiac,
      occupation,
      careerName: career.name,
      careerDesc: career.desc,
      resultEmoji: career.emoji,
      avatarUrl: userInfo.avatarUrl || '',
      freeCount,
    })

    this.refreshFreeCount()
  },

  refreshFreeCount() {
    const app = getApp<IAppOption>()
    if (!app.globalData.openId) return
    wx.request({
      url: `${app.globalData.apiBase}/user/free-count`,
      method: 'GET',
      data: { open_id: app.globalData.openId },
      success: (resp: WechatMiniprogram.RequestSuccessCallbackResult) => {
        const data = resp.data as FreeCountResponse
        if (data?.free_count !== undefined) {
          this.setData({ freeCount: data.free_count })
          app.globalData.freeCount = data.free_count
        }
      },
    })
  },

  onViewAnalysis() {
    if (this.data.showDetail) return

    if (this.data.freeCount > 0) {
      this.useFreeTrial()
    } else {
      this.startPayment()
    }
  },

  useFreeTrial() {
    const app = getApp<IAppOption>()
    wx.request({
      url: `${app.globalData.apiBase}/analysis/free`,
      method: 'POST',
      data: { open_id: app.globalData.openId },
      success: (resp: WechatMiniprogram.RequestSuccessCallbackResult) => {
        const data = resp.data as FreeTrialResponse
        if (data?.success) {
          const detail = generateDetail(
            this.data.name, this.data.gender,
            this.data.zodiac, this.data.careerName,
          )
          this.setData({
            showDetail: true,
            detailAnalysis: detail,
            freeCount: data.free_count ?? 0,
          })
          app.globalData.freeCount = data.free_count
        } else {
          wx.showToast({ title: data?.message || '使用失败', icon: 'none' })
        }
      },
      fail: () => {
        wx.showToast({ title: '网络错误', icon: 'none' })
      },
    })
  },

  startPayment() {
    const app = getApp<IAppOption>()
    wx.request({
      url: `${app.globalData.apiBase}/pay/create`,
      method: 'POST',
      data: { open_id: app.globalData.openId },
      success: (resp: WechatMiniprogram.RequestSuccessCallbackResult) => {
        const data = resp.data as PayCreateResponse
        if (!data?.pay_params) {
          wx.showToast({ title: '创建订单失败', icon: 'none' })
          return
        }
        const p = data.pay_params
        wx.requestPayment({
          timeStamp: p.timeStamp,
          nonceStr: p.nonceStr,
          package: p.package,
          signType: p.signType,
          paySign: p.paySign,
          success: () => {
            const detail = generateDetail(
              this.data.name, this.data.gender,
              this.data.zodiac, this.data.careerName,
            )
            this.setData({ showDetail: true, detailAnalysis: detail })
            wx.showToast({ title: '解锁成功', icon: 'success' })
          },
          fail: () => {
            wx.showToast({ title: '支付取消', icon: 'none' })
          },
        })
      },
      fail: () => {
        wx.showToast({ title: '网络错误', icon: 'none' })
      },
    })
  },

  onReady() {
    const ctx = wx.createCanvasContext('qrcode')
    drawQRCode(ctx, 200)
  },

  onRestart() {
    wx.reLaunch({ url: '/pages/index/index' })
  },

  onShareAppMessage(): WechatMiniprogram.Page.ICustomShareContent {
    const openId = getApp<IAppOption>().globalData.openId
    return {
      title: `${this.data.name}的命定职业是「${this.data.careerName}」，快来测测你的！`,
      path: `/pages/index/index?ref=${openId}`,
    }
  },
})
