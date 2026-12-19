<template>
  <div class="mask" role="dialog" aria-label="模拟抽奖结果">
    <div class="pop">
      <img class="top-close" src="~@/assets/img/turntable/gift-close.png" alt="关闭" @click="close" />
      <div class="confirm" @click="confirm"></div>
    </div>
    <div class="canvas" role="img" :aria-label="rewardSummary" ref="canvas"></div>
  </div>
</template>

<script>
import PixiApp from '@/utils/PixiApp'
export default {
  name: 'PopReward',
  props: {
    giftbag: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    rewardSummary() {
      return this.giftbag.map(({ label, num }) => `${label} × ${num}`).join('、')
    }
  },
  mounted() {
    let pixiApp = new PixiApp(this.giftbag)
    this.$refs.canvas.appendChild(pixiApp.app.view)
    this.app = pixiApp
  },
  methods: {
    confirm() {
      this.close()
    },
    close() {
      this.$emit('update:isShow', false)
      this.app.removeApp()
    }
  }
}
</script>

<style lang="less" scoped>
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 110;
  background: url('~@/assets/img/turntable/mask-bg.png') no-repeat center center;
  background-size: 100% 100%;
  &::after {
    content: '';
    width: 100%;
    height: 100%;
    position: fixed;
    top: 0;
    left: 0;
    background: rgba(0, 0, 0, 0.6);
    z-index: -1;
  }
  .pop {
    position: absolute;
    inset: 0;
    z-index: 1;
    .top-close {
      width: 0.42rem;
      height: 0.42rem;
      position: absolute;
      top: max(12px, calc(50% - 5.25rem));
      right: 0.16rem;
    }
    .confirm {
      width: 3.81rem;
      height: 1.2rem;
      position: absolute;
      left: 50%;
      top: min(calc(50% + 1.86rem), calc(100% - 1.4rem));
      transform: translateX(-50%);
      background: url('~@/assets/img/turntable/text5.png') no-repeat center 0.36rem,
        url('~@/assets/img/turntable/btn_pink2.png') no-repeat;
      background-size: 1.66rem 0.44rem, 100%;
    }
  }
}
.canvas {
  pointer-events: none;
  width: 100%;
  height: 100%;
}
</style>
