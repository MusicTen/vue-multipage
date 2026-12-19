<template>
  <div class="home">
    <img alt="Vue logo" src="../../../assets/logo.png" />
    <HelloWorld msg="Welcome to index" />
    <nav aria-label="示例页面">
      <a href="./test.html">Test</a>
      <a href="./laborDayActivity.html">五一活动</a>
      <a href="./moneyTree.html">摇钱树</a>
      <a href="./turntable.html">转盘</a>
      <a href="./wheel.html">抽奖</a>
      <a href="./work.html">打工</a>
    </nav>
  </div>
</template>

<script>
// @ is an alias to /src
import HelloWorld from '@/components/HelloWorld.vue'

export default {
  name: 'home',
  components: {
    HelloWorld
  }
}
</script>

<style scoped>
nav {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1em;
  padding: 1em;
}
a {
  color: #247655;
}
</style>
