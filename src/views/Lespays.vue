<script setup>
import { onMounted, ref } from 'vue'
import CardPays from '../components/CardPays.vue'

let data = ref('')
let listeComplete = ref('')
let recherche = ref('')

const showFlags = ref(true)
const selectedPays = ref([])

onMounted(async () => {
  const res = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags')
    .then(response => response.json())
    .then(data => {
      return data
    })

  data.value = res
  listeComplete.value = res
})

function filtrer() {
  data.value = listeComplete.value.filter((pays) => {
    return pays.name.common.toLowerCase().includes(recherche.value.toLowerCase())
  })
}

function handleSelectPays(nom, isSelected) {
  if (isSelected) {
    if (!selectedPays.value.includes(nom)) {
      selectedPays.value.push(nom)
    }
    console.log(`${nom} sélectionné`)
  } else {
    selectedPays.value = selectedPays.value.filter((x) => x !== nom)
    console.log(`${nom} désélectionné`)
  }
}
</script>

<template>
  <div>
    <h2>Pays</h2>

    <input v-model="recherche" placeholder="Rechercher un pays" />
    <button @click="filtrer">Filtrer</button>

    <!-- Checkbox drapeaux (Ex 1) -->
    <div>
      <input type="checkbox" v-model="showFlags" />
      <label>Afficher les drapeaux</label>
    </div>

    <p>Nombre de pays sélectionnés : {{ selectedPays.length }}</p>

    <div v-if="data" class="grid">
      <CardPays
        v-for="pays in data"
        :key="pays.name.common"
        :pays="pays"
        :showFlags="showFlags"
        @selectPays="handleSelectPays"
      />
    </div>

    <div v-else>
      <p>Chargement...</p>
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
</style>
