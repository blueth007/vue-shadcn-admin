<script lang="ts" setup>
import { ref, provide } from 'vue';
import TopLoadingBar from '../../TopLoadingBar.vue';

const props = defineProps<{
    containerProps?: any,
}>();
const refLoadingBar = ref();

function start(type: "continuous" | "static" = "continuous") {
    return refLoadingBar.value?.start(type);
}
function complete() {
    refLoadingBar.value?.complete();
}
function getProgress() {
    return refLoadingBar.value?.getProgress() || 0;
}
function increase(val: number) {
    refLoadingBar.value?.increase(val)
}
function decrease(val: number) {
    refLoadingBar.value?.decrease(val)
}
function setProps(newProps: any) {
    Object.assign(props.containerProps || {}, newProps)
}

provide('topLoadingBar', { start, complete, getProgress, increase, decrease, setProps });

</script>
<template>
    <TopLoadingBar ref="refLoadingBar" v-bind="containerProps" />
    <slot />
</template>