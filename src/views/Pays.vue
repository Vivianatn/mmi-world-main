<script setup>
import {onMounted, ref} from 'vue'
import CardPays from '../components/CardPays.vue'



const data = ref(null)

onMounted(async () => {
    data.value = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,flags')
    .then(r => r.json())
})



</script>


<template>
    <div class="home">
        <h1>Liste des pays</h1>
        <!-- <CardPays nom="France" capitale="Paris" />
        <CardPays nom="Japon" capitale="Tokyo" />
        <CardPays nom="Brésil" capitale="Brasilia" /> -->

        <div v-if="data">
            <ul>
            <li v-for="pays in data" :key="pays.name.common" >
                {{ pays.name.common }}
                <router-link :to="{ name: 'fiche-pays', params: { nom: pays.name.common } }">Voir la fiche</router-link>

            </li>
            </ul>
        </div>
        <div v-else>
            <p>Chargement...</p>
        </div>

    </div>
</template>


<style scoped>
.home {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px;
  font-family: system-ui, Arial, sans-serif;
}

h1 {
  margin-bottom: 16px;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 12px 14px;
  margin-bottom: 10px;

  border: 1px solid #ddd;
  border-radius: 10px;
  background: #fff;
}

a {
  text-decoration: none;
  font-weight: 600;
  color: #2563eb;
}

a:hover {
  text-decoration: underline;
}
</style>
