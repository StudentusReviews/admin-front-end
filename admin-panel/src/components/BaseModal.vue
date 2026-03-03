<script setup lang="ts">
const isOpen = defineModel<boolean>();
</script>

<template>
  <v-dialog v-model="isOpen" max-width="600">
    <v-card class="square-modal pa-6">
      <v-btn
        icon="mdi-close"
        variant="plain"
        class="close-btn"
        @click="isOpen = false"
        :ripple="false"
      ></v-btn>

      <div class="modal-content mt-2">
        <slot></slot>
      </div>

      <div class="modal-actions mt-6 d-flex gap-4">
        <slot name="actions"></slot>
      </div>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.square-modal {
  border-radius: 0 !important;
  border: 2px solid black;
  position: relative;
}
.close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  color: black;
  opacity: 1;
}
.gap-4 {
  gap: 16px;
}
</style>
