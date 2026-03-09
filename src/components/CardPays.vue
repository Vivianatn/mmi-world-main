<script setup>
import { ref, watch } from 'vue'

const emit = defineEmits(['selectPays'])
const props = defineProps(['pays', 'showFlags'])

const selected = ref(false)

watch(() => props.showFlags, (newValue, oldValue) => {
  console.log(`showFlags changed from ${oldValue} to ${newValue}`)
})

function onSelectChange() {
  emit('selectPays', props.pays.name.common, selected.value)
}



</script>

<template>
  <div class="card">
    <p class="nom">{{ props.pays.name.common }}</p>
    <p v-if="props.pays.capital" class="capitale">{{ props.pays.capital[0] }}</p>

    <img
      v-if="props.showFlags && props.pays.flags"
      :src="props.pays.flags.png"
      alt="flag"
    />

    <div>
      <input type="checkbox" v-model="selected" @change="onSelectChange" />
      <label>Selectionner</label>
    </div>

    <router-link
      :to="{ name: 'fiche-pays', params: { id: props.pays.name.common } }"
      class="link"
    >
      A propos
    </router-link>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ccc;
  padding: 16px;
  margin: 10px;
  width: 300px;
}
.nom {
  font-weight: bold;
  margin: 0;
}
.capitale {
  margin: 0 0 10px 0;
}
.link {
  display: block;
  margin-top: 10px;
}
</style>
