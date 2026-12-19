/* eslint-disable no-undef */
// import * as PIXI from 'pixi.js'
import { Sprite, Application, AnimatedSprite, Loader, Spritesheet, Text, Container } from 'pixi.js-legacy'
// let { Sprite, Application, AnimatedSprite, Loader, Spritesheet, Text, Container } = PIXI

const width = window.innerWidth
const height = window.innerHeight
const devicePixelRatio = window.devicePixelRatio || 1
const ICON_NUM = 50

function loadedTexture(resource) {
  return resource && !resource.error && resource.texture?.valid ? resource.texture : null
}

class PixiApp {
  movieClips = []
  downList = []
  app
  props
  // eslint-disable-next-line no-unused-vars
  constructor(options) {
    this.props = options || []
    let app = new Application({
      // antialias: true,
      // forceCanvas: true,
      transparent: true,
      width: width * devicePixelRatio,
      height: height * devicePixelRatio,
      resolution: devicePixelRatio
    })
    app.renderer.autoResize = true
    app.view.style.width = width + 'px'
    app.view.style.height = height + 'px'
    app.renderer.resize(width, height)
    app.ticker.add(delta => this.gameLoop(delta))
    this.app = app
    this.init()
  }
  init() {
    this.loadFrameAnimateData()
    this.loadRes()
  }
  removeApp() {
    this.app.destroy()
    this.app = null
  }
  // 加载彩带资源
  resArr = [
    { name: 'ribbon1', url: require('@/assets/img/ani/ribbon1.png') },
    { name: 'ribbon2', url: require('@/assets/img/ani/ribbon2.png') },
    { name: 'ribbon3', url: require('@/assets/img/ani/ribbon3.png') },
    { name: 'ribbon4', url: require('@/assets/img/ani/ribbon4.png') },
    { name: 'ribbon5', url: require('@/assets/img/ani/ribbon5.png') }
  ]
  loadRes() {
    new Loader().add(this.resArr).load(this.setup.bind(this))
  }
  setup(loader, resources) {
    if (!this.app) return
    for (let i = 0; i <= ICON_NUM; i++) {
      let random = Math.floor(Math.random() * this.resArr.length) + 1
      let imgUrl = 'ribbon' + random
      const texture = loadedTexture(resources[imgUrl])
      if (!texture) continue
      let img = new Sprite(texture)
      img.scale.set(0.7)
      this.app.stage.addChild(img)
      this.ribbonInit(img)
      this.downList.push(img)
    }
  }
  createBubble(resources, { id, num, label }) {
    const bubble = new Container()
    const halo = this.createHalo(resources)
    const texture = loadedTexture(resources[id])
    const prop = texture ? new Sprite(texture) : new Text(label, { fill: '#FFFFFF', fontSize: 24 })
    const text = new Text(`x${num}`, {
      fill: '#F03E6B',
      strokeThickness: 5,
      fontSize: 32,
      fontWeight: 'bold',
      stroke: '#FFFFFF'
    })
    const background = loadedTexture(resources.bubble)
    if (background) bubble.addChild(new Sprite(background))
    for (const child of [prop, halo, text]) {
      if (!child) continue
      child.anchor.set(0.5)
      child.position.set(72, child === text ? 142 : 72)
      bubble.addChild(child)
    }
    return bubble
  }
  ribbonInit(img) {
    img.vx = 5
    img.vy = 5
    img.anchor.set(0.5)
    img.alpha = 0
    img.x = Math.random() * width
    img.y = -Math.random() * 1000
    img.visible = false
    img.closed = false
  }
  gameLoop() {
    let data = this.downList
    data.forEach(item => {
      if (!item.closed) {
        item.visible = true
        item.alpha += 0.01
      }
      item.y += item.vy
      let random = Math.random()
      if (item.y >= 0) item.rotation += 0.04

      if (!item.hideY) {
        let hh = height * (2 / 3)
        let hideY = random * hh
        if (hideY < 100) hideY = 200
        if (hideY > hh) hideY = hh
        item.hideY = hideY
      }

      if (item.y > item.hideY && item.alpha > 0) {
        item.closed = true
        item.alpha -= 0.1
        if (item.alpha == 0) item.visible = false
      }

      if (item.closed && item.alpha <= 0 && item.parent) {
        // this.ribbonInit(item)
        item.parent.removeChild(item)
      }
    })
  }
  createTitle(resources) {
    const texture = loadedTexture(resources.title)
    if (!texture) return
    let title = new Sprite(texture)
    title.scale.set(Math.min(0.5, (width - 32) / title.width))
    title.x = (width - title.width) >> 1
    title.y = Math.max(12, (height >> 1) - 200)
    this.app.stage.addChildAt(title, 0)
  }
  loadFrameAnimateData() {
    // 加载帧动画资源
    const res = [
      {
        name: 'bubble',
        url: require('@/assets/img/ani/bubble.png')
      },
      {
        name: 'title',
        url: require('@/assets/img/turntable/title2.png')
      },
      {
        name: '2',
        url: require('@/assets/img/turntable/icon_2.png')
      },
      {
        name: '5',
        url: require('@/assets/img/turntable/icon_5.png')
      },
      {
        name: '6',
        url: require('@/assets/img/turntable/icon_6.png')
      },
      {
        name: '103',
        url: require('@/assets/img/turntable/icon_103.png')
      },
      {
        name: 'gold',
        url: require('@/assets/img/turntable/icon_gold.png')
      },
      {
        name: 'ticket',
        url: require('@/assets/img/turntable/icon_ticket.png')
      }
    ]
    const GAP = this.props.length > 3 ? 10 : 30
    // const { width: stageWidth, height: stageHeight } = this.app.renderer
    let loader = new Loader()
    loader
      .add('circle', require('./circle.png'))
      .add(res)
      .load((loader, resources) => {
        if (!this.app) return
        const texture = loadedTexture(resources.circle)
        const atlas = require('./circle.json')
        // 加载失败时 PIXI 也可能给出 1 × 1 的占位纹理。
        if (!texture || texture.width < atlas.meta.size.w || texture.height < atlas.meta.size.h) {
          return this.showRewards(resources, GAP)
        }
        const sheet = new Spritesheet(texture.baseTexture, atlas)
        sheet.parse(() => {
          if (!this.app) return
          resources.circle.spritesheet = sheet
          this.showRewards(resources, GAP)
        })
      })
  }
  showRewards(resources, GAP) {
    this.createTitle(resources)
    const container = new Container()
    const step = 144 + GAP
    const totalWidth = step * this.props.length - GAP
    const scale = Math.min(0.5, (width - 32) / totalWidth)
    this.props.forEach((item, idx) => {
      const bubble = this.createBubble(resources, item)
      bubble.x = step * idx
      container.addChild(bubble)
    })
    container.scale.set(scale)
    container.x = (width - totalWidth * scale) / 2
    container.y = height / 2 - 70
    this.app.stage.addChildAt(container, 0)
  }
  createHalo(resources, name = 'circle') {
    const frames = resources[name]?.spritesheet?.animations[name]
    if (!frames?.length) return
    const movieClip = new AnimatedSprite(frames)
    movieClip.play()
    movieClip.loop = false
    movieClip.scale.set(2)
    return movieClip
  }
}

export default PixiApp
