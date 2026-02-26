<template>
  <div id="app">
    <LayoutTop />
  </div>
</template>

<script>
import LayoutTop from './components/LayoutTop.vue'

export default {
  name: 'App',
  components: {
    LayoutTop: LayoutTop
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  margin: 0;
  padding: 0;
}
</style>