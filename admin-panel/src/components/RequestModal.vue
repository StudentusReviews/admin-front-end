<script setup lang="ts">
import BaseModal from './BaseModal.vue';
import type { RequestItem } from '@/types/request';

const isOpen = defineModel<boolean>();

defineProps<{
  item: RequestItem | null
}>();

const emit = defineEmits(['approve', 'reject']);

const onApprove = () => {
  emit('approve');
  isOpen.value = false;
};

const onReject = () => {
  emit('reject');
  isOpen.value = false;
};
</script>

<template>
  <BaseModal v-model="isOpen">
    <template #default>
      <div v-if="item" class="text-body-1 text-black">
        <div class="mb-2">Айді студента: {{ item.userId }}</div>
        <div class="mb-2">Айді заявки: {{ item.id }}</div>
        <div class="mb-2">Назва універу: {{ item.university }}</div>
        <div class="mb-4">Домен: {{ item.domain }}</div>

        <div class="mb-1">Коментар:</div>
        <div>{{ item.comment }}</div>
      </div>
    </template>

    <template #actions>
      <v-btn
        variant="outlined"
        color="#4CAF50"
        class="square-btn px-4"
        height="36"
        @click="onApprove"
      >
        Одобрити
      </v-btn>
      <v-btn
        variant="outlined"
        color="#D32F2F"
        class="square-btn px-4"
        height="36"
        @click="onReject"
      >
        Відхилити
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
</style>
