<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue"
import * as ElIcons from "@element-plus/icons-vue"

interface Props {
  name: string
  color?: string
  size?: number | string
}

const props = withDefaults(defineProps<Props>(), {
  color: "currentColor",
  size: 20,
})

const isElementIcon = computed(() => props.name.startsWith("el-"))
const isLocalIcon = computed(() => props.name.startsWith("local-"))

const iconName = computed(() => props.name.replace(/^el-|^local-/, ""))

// ✅ normalize size (number → px, string → keep as-is)
const normalizedSize = computed(() =>
  typeof props.size === "number" ? `${props.size}px` : props.size
)

// Element Plus dynamic icon
const ElIconComp = computed(() => {
  if (!isElementIcon.value) return null
  const compName =
    iconName.value.charAt(0).toUpperCase() + iconName.value.slice(1)
  return (ElIcons as Record<string, any>)[compName] || null
})

// Local SVG (vite-svg-loader)
const LocalIconComp = computed(() => {
  if (!isLocalIcon.value) return null
  return defineAsyncComponent(() =>
    import(`@/assets/icons/${iconName.value}.svg`)
  )
})
</script>

<template>
  <!-- Element Plus -->
  <component
    v-if="isElementIcon && ElIconComp"
    :is="ElIconComp"
    :style="{ color, fontSize: normalizedSize }"
  />

  <!-- Local SVG -->
  <component
    v-else-if="isLocalIcon && LocalIconComp"
    :is="LocalIconComp"
    :style="{ fill: color, width: normalizedSize, height: normalizedSize }"
  />

  <!-- Fallback -->
  <span v-else style="color: red;">⚠ Unknown icon</span>
</template>
