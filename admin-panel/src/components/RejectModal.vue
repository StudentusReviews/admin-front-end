<script setup lang="ts">
import { ref, watch } from 'vue';
import BaseModal from './BaseModal.vue';

const isOpen = defineModel<boolean>();
const reason = ref('');

const emit = defineEmits(['submit', 'cancel']);

const onSubmit = () => {
  emit('submit', reason.value);
  reason.value = '';
  isOpen.value = false;
};

watch(isOpen, (newValue) => {
  if (!newValue) {
    emit('cancel');
  }
});
</script>

<template>
  <BaseModal v-model="isOpen">
    <template #default>
      <div class="mb-3 text-body-1 font-weight-medium text-black">
        Напишіть причину відмови (необов'язково)
      </div>

      <v-textarea
        v-model="reason"
        variant="outlined"
        hide-details
        no-resize
        rows="6"
        class="square-textarea"
      ></v-textarea>
    </template>

    <template #actions>
      <v-btn
        variant="outlined"
        color="#1976D2"
        class="square-btn px-6"
        height="36"
        @click="onSubmit"
      >
        Готово
      </v-btn>
    </template>
  </BaseModal>
</template>

<style scoped>
.square-btn {
  border-radius: 0 !important;
  text-transform: none;
  font-weight: 500;
  letter-spacing: normal;
  border-width: 1px;
}
:deep(.v-field) {
  border-radius: 0 !important;
}
:deep(.v-field__outline__start),
:deep(.v-field__outline__end),
:deep(.v-field__outline__notch::before),
:deep(.v-field__outline__notch::after) {
  border-color: black !important;
  opacity: 1 !important;
}
</style>
