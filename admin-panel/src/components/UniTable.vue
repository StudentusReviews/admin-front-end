<script setup lang="ts">
import { ref } from 'vue';
import { useUniversityStore } from '@/stores/universityStore';

const store = useUniversityStore();
const selected = ref([]);

const headers = [
  { title: 'ID універа', key: 'id', sortable: false, width: '20%' },
  { title: 'Назва', key: 'name', sortable: false, width: '20%' },
  { title: 'Домен', key: 'domain', sortable: false, width: '150px' },
  { title: 'Дії', key: 'actions', sortable: false }
];
</script>

<template>
  <div class="table-wrapper">
    <v-data-table-server
      v-model="selected"
      :headers="headers"
      :items="store.items"
      :items-length="store.totalItems"
      :loading="store.isLoading"
      show-select
      hide-default-footer
      class="custom-table"
    >
      <template #header.data-table-select></template>

      <template #item.actions="{ item }">
        <div class="d-flex justify-center gap-2">
          <v-btn variant="outlined" color="#1976D2" class="square-btn px-2" height="32">
            Див.
          </v-btn>
          <v-btn variant="outlined" color="#00897B" class="square-btn px-2" height="32">
            Редагувати
          </v-btn>
          <v-btn variant="outlined" color="#D32F2F" class="square-btn px-2" height="32">
            Видалити
          </v-btn>
        </div>
      </template>
    </v-data-table-server>
  </div>
</template>

<style scoped>
.gap-2 {
  gap: 8px;
}
.square-btn {
  border-radius: 0 !important;
  text-transform: none;
  font-weight: 500;
  letter-spacing: normal;
  border-width: 1px;
}
:deep(.v-data-table) {
  background: transparent !important;
}
:deep(.v-data-table__th) {
  font-weight: 600 !important;
  font-size: 15px !important;
  border-bottom: 2px solid black !important;
  color: black !important;
}
:deep(.v-selection-control__input) {
  border-radius: 0 !important;
}
:deep(.v-checkbox-btn .v-selection-control__wrapper) {
  border-radius: 0 !important;
}
:deep(.v-data-table table) {
  table-layout: fixed !important;
  width: 100% !important;
}
:deep(.v-data-table td) {
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
}
:deep(.v-data-table th:first-child),
:deep(.v-data-table td:first-child) {
  width: 60px !important;
  overflow: visible !important;
}
:deep(.v-data-table th:last-child),
:deep(.v-data-table td:last-child) {
  width: 180px !important;
  overflow: visible !important;
}
:deep(.v-data-table tbody tr) {
  transition: background-color 0.2s ease;
}
:deep(.v-data-table tbody tr:hover) {
  background-color: #f7f7f7 !important;
}
:deep(.v-data-table tbody tr:has(input:checked)) {
  background-color: #eeeeee !important;
}
</style>
