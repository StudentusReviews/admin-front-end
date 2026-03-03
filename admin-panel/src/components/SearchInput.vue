<script setup lang="ts">
const modelValue = defineModel<string>();

const emit = defineEmits(['search']);

let timeout: ReturnType<typeof setTimeout> | null = null;

const onInput = () => {
  if (timeout) clearTimeout(timeout);
  timeout = setTimeout(() => {
    emit('search');
  }, 500);
};
</script>

<template>
  <v-text-field
    v-model="modelValue"
    @input="onInput"
    placeholder="Пошук"
    variant="outlined"
    density="compact"
    hide-details
    class="square-input"
  ></v-text-field>
</template>

<style scoped>
.square-input {
  max-width: 350px;
}
:deep(.v-field) {
  border-radius: 0 !important;
  border-color: black !important;
}
</style>
