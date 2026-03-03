<script setup lang="ts">
import { onMounted } from 'vue';
import SearchInput from '@/components/SearchInput.vue';
import DataTable from '@/components/DataTable.vue';
import { useRequestsStore } from '@/stores/requestStore';

const store = useRequestsStore();

onMounted(() => {
  store.fetchRequests();
});

const onSearch = () => {
  store.currentPage = 1;
  store.fetchRequests();
};

const onFilterChange = () => {
  store.currentPage = 1;
  store.fetchRequests();
};

const perPageOptions = [
  { title: '6 записів', value: 6 },
  { title: '12 записів', value: 12 },
  { title: '24 записи', value: 24 }
];
</script>

<template>
  <v-container fluid class="pa-6">

    <h1 class="text-h5 font-weight-bold mb-3">Опрацювання заявок</h1>
    <v-divider class="mb-8 border-opacity-100" color="black" thickness="2"></v-divider>

    <v-row class="align-center mb-6" no-gutters>
      <v-col cols="12" sm="6">
        <SearchInput v-model="store.searchQuery" @search="onSearch" />
      </v-col>

      <v-col cols="12" sm="6" class="d-flex justify-sm-end align-center mt-4 mt-sm-0">
        <span class="mr-3 text-body-1 font-weight-medium">Показувати</span>
        <v-select
          v-model="store.itemsPerPage"
          :items="perPageOptions"
          item-title="title"
          item-value="value"
          variant="outlined"
          density="compact"
          hide-details
          class="square-select"
          @update:model-value="store.fetchRequests()"
        ></v-select>
      </v-col>
    </v-row>

    <v-row class="align-center mb-6" no-gutters>
      <v-col cols="12" sm="6">
        <span class="text-body-1 font-weight-medium">
          Показано {{ store.items.length }} результатів з {{ store.totalItems }}
        </span>
      </v-col>

      <v-col cols="12" sm="6" class="d-flex justify-sm-end mt-4 mt-sm-0">
        <v-pagination
          v-model="store.currentPage"
          :length="store.totalPages"
          :total-visible="4"
          active-color="black"
          density="compact"
          rounded="0"
          @update:model-value="store.fetchRequests()"
        ></v-pagination>
      </v-col>
    </v-row>

    <DataTable class="mb-6" />

    <v-row class="align-center mb-6" no-gutters v-if="store.totalItems > 0">
      <v-spacer></v-spacer>

      <v-col cols="12" sm="6" class="d-flex justify-sm-end mt-4 mt-sm-0">
        <v-pagination
          v-model="store.currentPage"
          :length="store.totalPages"
          :total-visible="4"
          active-color="black"
          density="compact"
          rounded="0"
          @update:model-value="store.fetchRequests()"
        ></v-pagination>
      </v-col>
    </v-row>

  </v-container>
</template>

<style scoped>
.square-select {
  max-width: 160px;
}
:deep(.square-select .v-field) {
  border-radius: 0 !important;
}

:deep(.v-pagination__item),
:deep(.v-pagination__prev),
:deep(.v-pagination__next) {
  border: 1px solid black;
  border-radius: 0 !important;
  margin: 0 4px;
}
</style>
