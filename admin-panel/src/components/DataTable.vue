<script setup lang="ts">
import { ref } from 'vue';
import { useRequestsStore } from '@/stores/requestStore';
import type { RequestItem } from '@/types/request';
import RequestModal from '@/components/RequestModal.vue';
import RejectModal from '@/components/RejectModal.vue';

const store = useRequestsStore();
const selected = ref([]);
const isModalOpen = ref(false);
const selectedItem = ref<RequestItem | null>(null);

const openModal = (item: RequestItem) => {
  selectedItem.value = item;
  isModalOpen.value = true;
};

const headers = [
  { title: 'ID заявки', key: 'id', sortable: false, width: '20%' },
  { title: 'ID користувача', key: 'userId', sortable: false, width: '20%' },
  { title: 'Домен', key: 'domain', sortable: false, width: '100px' },
  { title: 'Університет', key: 'university', sortable: false },
  { title: 'Дії', key: 'actions', sortable: false, align: 'center' as const }
];

const isRejectModalOpen = ref(false);
const itemToReject = ref<RequestItem | null>(null);
const openedFromDetails = ref(false);

const openRejectModal = (item: RequestItem, fromDetails = false) => {
  itemToReject.value = item;
  openedFromDetails.value = fromDetails;

  if (fromDetails) {
    isModalOpen.value = false;
  }

  isRejectModalOpen.value = true;
};

const handleRejectSubmit = async (reason: string) => {
  if (itemToReject.value) {
    await store.rejectRequest(itemToReject.value.id, reason);
  }
};
const handleRejectCancel = () => {
  if (openedFromDetails.value) {
    isModalOpen.value = true;
  }
  openedFromDetails.value = false;
};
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
          <v-btn
            variant="outlined"
            color="#1976D2"
            class="square-btn px-2"
            height="32"
            @click="openModal(item)"
          >
            Див.
          </v-btn>
          <v-btn
            variant="outlined"
            color="#D32F2F"
            class="square-btn px-2"
            height="32"
            @click="openRejectModal(item)"
          >
            Відхил.
          </v-btn>
        </div>
      </template>
    </v-data-table-server>

    <RequestModal
      v-model="isModalOpen"
      :item="selectedItem"
      @approve="console.log('Одобрено заявку:', selectedItem?.id)"
      @reject="openRejectModal(selectedItem!, true)"
    />
    <RejectModal
      v-model="isRejectModalOpen"
      @submit="handleRejectSubmit"
      @cancel="handleRejectCancel"
    />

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
