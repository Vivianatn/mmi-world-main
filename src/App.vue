<script setup></script>

<template>
  <div>
    <nav class="navbar">
      <h1 class="title">Mon application</h1>
      <div class="nav-links">
          <router-link to="/">Accueil</router-link>
          <router-link to="/about">A propos</router-link>
          <router-link to="/pays">Pays</router-link>
      </div>
    </nav>

    <router-view></router-view>
  </div>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 18px 40px;
  background: #1e3a8a; /* couleur unie */
  color: white;
}

.title {
  margin: 0;
  font-size: 22px;
  font-weight: bold;
}

.nav-links {
  display: flex;
  gap: 25px;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 6px;
  transition: background 0.3s ease;
}

.nav-links a:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* Lien actif */
.router-link-active {
  background: white;
  color: #1e3a8a !important;
}
</style>
