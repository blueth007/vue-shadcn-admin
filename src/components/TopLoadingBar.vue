<script lang="ts" setup>

import { ref, computed, reactive, watch, onMounted, onUnmounted, nextTick, provide, type CSSProperties } from "vue";


/** Utils: 你需要将这两个工具函数内容粘过来 */
function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function randomValue(min: number, max: number): number {
    if (max < min) return min;
    return Math.random() * (max - min) + min;
}

/** Props 定义 */
const props = withDefaults(defineProps<{
    progress?: number;
    color?: string;
    shadow?: boolean;
    background?: string;
    height?: number;
    onLoaderFinished?: () => void;
    className?: string;
    containerClassName?: string;
    loaderSpeed?: number;
    transitionTime?: number;
    waitingTime?: number;
    style?: Record<string, any>;
    containerStyle?: Record<string, any>;
    shadowStyle?: Record<string, any>;
}>(), {
    color: "red",
    height: 2,
    background: "transparent",
    shadow: true,
    className: "",
    containerClassName: "",
    loaderSpeed: 500,
    transitionTime: 300,
    waitingTime: 1000,
    style: () => ({}),
    containerStyle: () => ({}),
    shadowStyle: () => ({})
});

const emit = defineEmits(['update:progress', 'loader-finished'])

/** 局部状态 */
const localProgress = ref(0);
const isMounted = ref(false);
const loaderStyle = ref<Record<string, any>>({});
const shadowStyle = ref<Record<string, any>>({});
const pressedContinuous = reactive<{ active: boolean; refreshRate: number }>({ active: false, refreshRate: 1000 });
const pressedStaticStart = reactive<{ active: boolean; value: number }>({ active: false, value: 60 });
let intervalId: any = null;

/** 样式初始化 */
const initialLoaderStyle = computed(() => ({
    height: "100%",
    background: props.color,
    transition: `all ${props.loaderSpeed}ms ease`,
    width: "0%",
}));
const loaderContainerStyle = computed(() => ({
    'position': "fixed",
    'top': '0',
    'left': '0',
    'height': props.height + "px",
    'background': props.background,
    'z-index': 99999999999,
    'width': "100%",
}))
const initialShadowStyles = computed(() => ({
    boxShadow: `0 0 10px ${props.color}, 0 0 10px ${props.color}`,
    width: "5%",
    opacity: 1,
    position: "absolute",
    height: "100%",
    transition: `all ${props.loaderSpeed}ms ease`,
    transform: "rotate(2deg) translate(0px, -2px)",
    left: "-10rem",
}));

/** 样式响应更新 */
const updateLoaderStyles = (progressNum: number) => {
    loaderStyle.value = {
        ...loaderStyle.value,
        width: progressNum + '%',
        opacity: 1,
        transition: progressNum > 0 ? `all ${props.loaderSpeed}ms ease` : "",
        background: props.color,
    };
    if (props.shadow) {
        shadowStyle.value = {
            ...shadowStyle.value,
            left: (progressNum - 5.5) + '%',
            transition: progressNum > 0 ? `all ${props.loaderSpeed}ms ease` : "",
            boxShadow: `0 0 10px ${props.color}, 0 0 5px ${props.color}`,
        };
    }
};

/** 完成时处理 */
const handleFullProgress = (_progress: number) => {
    loaderStyle.value = {
        ...loaderStyle.value,
        width: '100%',
    };
    if (props.shadow) {
        shadowStyle.value = {
            ...shadowStyle.value,
            left: (_progress - 10) + '%',
        };
    }
    setTimeout(() => {
        if (!isMounted.value) return;
        loaderStyle.value = {
            ...loaderStyle.value,
            opacity: 0,
            width: "100%",
            transition: `all ${props.transitionTime}ms ease-out`,
            color: props.color,
        };
        setTimeout(() => {
            if (!isMounted.value) return;
            if (pressedContinuous.active) {
                pressedContinuous.active = false;
                localProgress.value = 0;
                updateLoaderStyles(0);
            }
            if (pressedStaticStart.active) {
                pressedStaticStart.active = false;
                localProgress.value = 0;
                updateLoaderStyles(0);
            }
            if (props.onLoaderFinished) props.onLoaderFinished();
            emit('loader-finished')
            localProgress.value = 0;
            updateLoaderStyles(0);
        }, props.transitionTime);
    }, props.waitingTime);
}

/** 进度检测 */
function checkIfFull(progressNum: number) {
    if (progressNum >= 100) {
        handleFullProgress(progressNum)
    } else {
        updateLoaderStyles(progressNum)
    }
}

/** 外部方法（暴露给父组件的API） */
function continuousStart(startingValue?: number, refreshRate = 1000) {
    if (pressedStaticStart.active) return;
    if (props.progress !== undefined) {
        console.warn("不推荐 props、方法混用！");
        return;
    }
    const val = startingValue || randomInt(10, 20);
    pressedContinuous.active = true;
    pressedContinuous.refreshRate = refreshRate;
    localProgress.value = val;
    checkIfFull(val);
}
function staticStart(startingValue?: number) {
    if (pressedContinuous.active) return;
    if (props.progress !== undefined) {
        console.warn("不推荐 props、方法混用！");
        return;
    }
    const val = startingValue || randomInt(30, 60);
    pressedStaticStart.active = true;
    pressedStaticStart.value = val;
    localProgress.value = val;
    checkIfFull(val);
}
function start(type: 'continuous' | 'static' = "continuous", startingValue?: number, refreshRate?: number) {
    if (props.progress !== undefined) {
        console.warn("不推荐 props、方法混用！");
        return;
    }
    if (type === "continuous") {
        pressedContinuous.active = true;
        pressedContinuous.refreshRate = refreshRate || 1000;
    } else {
        pressedStaticStart.active = true;
        pressedStaticStart.value = startingValue || 20;
    }
    const continuousRandom = randomInt(10, 20);
    const staticRandom = randomInt(30, 70);
    const val = startingValue || (type === "continuous" ? continuousRandom : staticRandom);
    localProgress.value = val;
    checkIfFull(val);
}
function complete() {
    if (props.progress !== undefined) {
        console.warn("不推荐 props、方法混用！");
        return;
    }
    localProgress.value = 100;
    checkIfFull(100);
}
function increase(value: number) {
    if (props.progress !== undefined) {
        console.warn("不推荐 props、方法混用！");
        return;
    }
    let newVal = localProgress.value + value;
    checkIfFull(newVal);
    localProgress.value = newVal;
}
function decrease(value: number) {
    if (props.progress !== undefined) {
        console.warn("不推荐 props、方法混用！");
        return;
    }
    let newVal = localProgress.value - value;
    checkIfFull(newVal);
    localProgress.value = newVal;
}
function getProgress() {
    return localProgress.value;
}

/** 方法暴露，供父组件ref访问 */
defineExpose({ continuousStart, staticStart, start, complete, increase, decrease, getProgress });

/** 受控模式 */
watch(() => props.progress, (val) => {
    if (val !== undefined) {
        checkIfFull(val);
        localProgress.value = val;
    }
});

/** 主动响应颜色变化来更新样式 */
watch(() => props.color, () => {
    updateLoaderStyles(localProgress.value)
});

/** 挂载/卸载 */
onMounted(() => {
    isMounted.value = true;
    loaderStyle.value = initialLoaderStyle.value;
    shadowStyle.value = initialShadowStyles.value;
});

/** Interval 实现动画推进 */
watch([() => pressedContinuous.active, () => pressedContinuous.refreshRate], ([active, refresh]) => {
    if (intervalId) {
        clearInterval(intervalId)
        intervalId = null
    }
    if (active) {
        intervalId = setInterval(() => {
            const minValue = Math.min(10, (100 - localProgress.value) / 5);
            const maxValue = Math.min(20, (100 - localProgress.value) / 3);
            const random = randomValue(minValue, maxValue);
            if (localProgress.value + random < 95) {
                localProgress.value += random
                checkIfFull(localProgress.value)
            }
        }, refresh)
    }
})
onUnmounted(() => {
    if (intervalId) clearInterval(intervalId);
    isMounted.value = false;
});

</script>

<template>
    <div :class="props.containerClassName"
        :style="{ ...loaderContainerStyle as CSSProperties, ...props.containerStyle }">
        <div :class="props.className" :style="{ ...loaderStyle, ...props.style }">
            <div v-if="props.shadow" :style="{ ...shadowStyle, ...props.shadowStyle }"></div>
        </div>
    </div>
</template>