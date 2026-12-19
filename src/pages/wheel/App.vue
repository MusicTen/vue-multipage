<template>
  <div class="content">
    <img class="play" @click="play" src="~@/assets/img/wheel/play.png" alt />
    <div class="tips">
      <div class="box">
        <div class="items">
          <span v-for="(item, index) in dataArr" :key="index">{{ item }}</span>
        </div>
      </div>
    </div>
    <div class="main">
      <ul>
        <li v-for="(item, i) in list" :key="i" :class="{ on: i == index }">
          <div>
            <img :src="item.img" alt />
            <!-- <p>{{ item.text }}</p> -->
          </div>
        </li>
        <img class="start" @click="startLottery" src="~@/assets/img/wheel/start.png" alt />
      </ul>
    </div>
    <div class="rule">
      <img src="~@/assets/img/wheel/rule.png" alt="" />
      <ul>
        <li>1、点击开始按钮，体验随机抽奖动画。</li>
        <li>2、每轮结束后可继续游戏，无需邀请好友。</li>
        <li>3、奖品与任务均为演示内容，不会发放奖励。</li>
      </ul>
    </div>
    <div class="mask" @touchmove.prevent v-if="isShowPop">
      <div class="how">
        <div class="pop">
          <img class="close" @click="close" src="~@/assets/img/wheel/close.png" alt />
          <ul class="task">
            <li v-for="level in task" :key="level">
              <h5>邀请{{ level }}人</h5>
              <span>+{{ level * 3 }}</span>
              <button disabled class="disable">仅演示</button>
            </li>
          </ul>
          <h4>邀请任务示例</h4>
          <ul class="explain">
            <li>此处仅展示任务样式，不需要邀请好友。</li>
            <li>关闭弹窗即可继续体验抽奖。</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="mask" @touchmove.prevent v-if="isShowReward">
      <div class="sub">
        <div class="title"></div>
        <div class="light">
          <img src="~@/assets/img/wheel/light.png" alt />
          <img src="~@/assets/img/wheel/bubble1.png" alt />
          <img src="~@/assets/img/wheel/bubble2.png" alt />
          <img src="~@/assets/img/wheel/close.png" alt />
        </div>
        <h5>{{ list[index].text }}</h5>
        <p>仅供演示，不发放实物或奖励</p>
        <button @click="goon">继续游戏</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'wheel',
  data() {
    return {
      dataArr: [
        '点击开始按钮，体验抽奖动画！',
        '本页仅供演示，不发放实物或奖励。',
        '无需邀请好友，可以重复体验。',
        '点击开始按钮，体验抽奖动画！',
        '本页仅供演示，不发放实物或奖励。',
        '无需邀请好友，可以重复体验。'
      ],
      isStart: 1,
      score: 10, //消耗积分
      list: [
        { img: require('@/assets/img/wheel/1.png'), text: '少量猪币' },
        { img: require('@/assets/img/wheel/6.png'), text: '大量灵气' },
        { img: require('@/assets/img/wheel/2.png'), text: '中量猪币' },
        { img: require('@/assets/img/wheel/7.png'), text: '猪肉脯*1' },
        { img: require('@/assets/img/wheel/3.png'), text: '大量猪币' },
        { img: require('@/assets/img/wheel/10.png'), text: '谢谢参与' },
        { img: require('@/assets/img/wheel/8.png'), text: '现金红包' },
        { img: require('@/assets/img/wheel/4.png'), text: '少量灵气' },
        { img: require('@/assets/img/wheel/9.png'), text: '碎片*1' },
        { img: require('@/assets/img/wheel/5.png'), text: '大量灵气' },
        { img: require('@/assets/img/wheel/9.png'), text: '碎片*1' },
        { img: require('@/assets/img/wheel/8.png'), text: '现金红包' }
      ], //奖品1-9
      index: -1, // 当前转动到哪个位置，起点位置
      count: 12, // 总共有多少个位置
      timer: 0, // 每次转动定时器
      speed: 200, // 初始转动速度
      times: 0, // 转动次数
      cycle: 20, // 转动基本次数：即至少需要转动多少次再进入抽奖环节
      prize: -1, // 中奖位置
      click: true,
      showToast: false, //显示中奖弹窗
      isShow: true,
      task: [1, 5, 10, 30, 50],
      isShowPop: false,
      isShowReward: false
    }
  },
  mounted() {},
  methods: {
    startLottery() {
      if (!this.click) return
      this.startRoll()
      this.isShow = false
    },
    // 开始转动
    startRoll() {
      this.click = false
      this.times += 1 // 转动次数
      this.oneRoll() // 转动过程调用的每一次转动方法，这里是第一次调用初始化
      // 如果当前转动次数达到要求 && 目前转到的位置是中奖位置
      if (this.times > this.cycle + 10 && this.prize === this.index) {
        clearTimeout(this.timer) // 清除转动定时器，停止转动
        this.prize = -1
        this.times = 0
        this.speed = 200
        setTimeout(() => {
          this.click = this.isShowReward = true
        }, 500)
      } else {
        if (this.times < this.cycle) {
          this.speed -= 10 // 加快转动速度
        } else if (this.times === this.cycle) {
          this.prize = Math.floor(Math.random() * this.count)
        } else if (
          this.times > this.cycle + 10 &&
          ((this.prize === 0 && this.index === 11) || this.prize === this.index + 1)
        ) {
          this.speed += 110
        } else {
          this.speed += 20
        }
        if (this.speed < 40) {
          this.speed = 40
        }
        this.timer = setTimeout(this.startRoll, this.speed)
      }
    },
    // 每一次转动
    oneRoll() {
      let index = this.index // 当前转动到哪个位置
      const count = this.count // 总共有多少个位置
      index += 1
      if (index > count - 1) {
        index = 0
      }
      this.index = index
    },
    play() {
      this.isShowPop = true
    },
    close() {
      this.isShowPop = false
    },
    goon() {
      this.isShowReward = false
    }
  }
}
</script>

<style lang="less" scoped>
@import '~@/style/reset.css';
@import '~@/style/wheel.less';
</style>
