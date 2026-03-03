<script setup lang="ts">

</script>

<template>
  <v-app>

    <v-navigation-drawer permanent elevation="2">
      <v-list>
        <v-list-item title="Studentus"></v-list-item>
      </v-list>

      <v-divider></v-divider>

      <v-list density="compact" nav>
        <v-list-item prepend-icon="mdi-home" title="Опрацювання заявок" value="home" to="/"></v-list-item>
        <v-list-item prepend-icon="mdi-account-group" title="Керування універами" value="users" to="/universities"></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar elevation="1">
      <v-app-bar-title>Dashboard</v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn icon="mdi-account-circle"></v-btn>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <router-view></router-view>
      </v-container>
    </v-main>

  </v-app>
</template>

<style scoped>

</style>
