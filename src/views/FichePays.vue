<script setup>
import { useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'

const route = useRoute()
const id = route.params.id
params: { id: props.pays.name.common }
fetch(`https://restcountries.com/v3.1/name/${id}?fields=...`)




const pays = ref(null)

onMounted(async () => {
  const res = await fetch(`https://restcountries.com/v3.1/name/${nom}?fields=name,capital,flags,languages,currencies,area`)
  const data = await res.json()
  pays.value = data[0]
})
</script>

<template>
<div class="page">
  <div v-if="pays">
    <img :src="pays.flags.png" :alt="pays.name.common" width="140" />
    <h1>{{ pays.name.common }}</h1>

    <p><strong>Capitale :</strong> {{ pays.capital ? pays.capital[0] : 'Inconnue' }}</p>
    <p><strong>Superficie :</strong> {{ pays.area }} km²</p>

    <p><strong>Langues :</strong>
      {{ pays.languages ? Object.values(pays.languages).join(', ') : 'Inconnues' }}
    </p>

    <p><strong>Monnaie :</strong>
      {{ pays.currencies ? Object.values(pays.currencies)[0].name : 'Inconnue' }}
    </p>
  </div>

  <div v-else>
    <p>Chargement...</p>
  </div>
</div>
</template>


<style scoped>
.page {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px;
  font-family: system-ui, Arial, sans-serif;
}

.card {
  border: 1px solid #ddd;
  border-radius: 14px;
  padding: 20px;
  background: #fff;
}

.header {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 16px;
}

img {
  border-radius: 10px;
  border: 1px solid #eee;
}

h1 {
  margin: 0;
}

p {
  margin: 8px 0;
}
</style>
