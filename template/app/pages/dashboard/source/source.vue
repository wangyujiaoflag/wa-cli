<template>
  <h3>
    这里展现 <b>{{ sort }}</b> 的具体课程内容
  </h3>
</template>

<script setup>
import { onMounted, watch, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const sort = ref("");

watch(
  () => route.query,
  () => {
    sort.value = route.query.side_key;
  }
);

onMounted(() => {
  console.log(route.query.side_key, "route.query.side_key");
  sort.value = route.query.side_key;
});
</script>

<style lang="less" scoped></style>
