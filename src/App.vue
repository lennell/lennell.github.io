<script setup lang="ts">
import { ref } from 'vue'

const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}
</script>

<template>
  <header class="top-nav">
    <button
      class="hamburger"
      @click="toggleMenu"
      aria-label="Meny"
    >
      ☰
    </button>

    <div class="brand">
      MY SPORTS
    </div>

    <nav :class="{ open: menuOpen }">
      <RouterLink to="/">Lap calculator</RouterLink>
      <RouterLink to="/page2">Live Events</RouterLink>
    </nav>
  </header>

  <main class="content">
    <RouterView />
  </main>
</template>

<style scoped>
.top-nav {
  background: #001f4d;
  color: white;
  height: 64px;
  display: flex;
  align-items: center;
  position: relative;
}

.hamburger {
  width: 60px;
  height: 64px;
  border: none;
  background: rgba(255,255,255,0.05);
  color: white;
  font-size: 1.4rem;
  cursor: pointer;
}

.brand {
  padding-left: 24px;
  font-weight: bold;
  font-size: 1.2rem;
}

nav {
  margin-left: 40px;
  display: flex;
  gap: 32px;
}

nav a {
  color: white;
  text-decoration: none;
  font-weight: 600;
}

nav a.router-link-active {
  text-decoration: underline;
}

/* Mobil */
@media (max-width: 768px) {
  nav {
    display: none;
    position: absolute;
    top: 64px;
    left: 0;
    width: 250px;
    margin-left: 0;
    flex-direction: column;
    background: #001f4d;
    padding: 1rem;
    gap: 1rem;
    box-shadow: 0 4px 10px rgb(0 0 0 / 20%);
  }

  nav.open {
    display: flex;
  }
}

/* Desktop */
@media (min-width: 769px) {
  .hamburger {
    display: none;
  }

  nav {
    display: flex;
  }
}

.content {
  padding: 16px;
}
</style>