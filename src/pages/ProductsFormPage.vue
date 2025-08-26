<template>
  <div style="max-width:560px" class="space-y-4">
    <h2 class="text-xl font-bold">{{ isEdit ? 'Editar' : 'Novo' }} Produto</h2>
    <form class="space-y-3" @submit.prevent="save">
      <input v-model="form.name" class="border" style="padding:8px;border-radius:6px;width:100%" placeholder="Nome" required />
      <input v-model="form.sku" class="border" style="padding:8px;border-radius:6px;width:100%" placeholder="SKU" />
      <input v-model="form.category" class="border" style="padding:8px;border-radius:6px;width:100%" placeholder="Categoria" />
      <input v-model.number="form.price" type="number" step="0.01" class="border" style="padding:8px;border-radius:6px;width:100%" placeholder="Preço" />
      <input v-model.number="form.minStock" type="number" class="border" style="padding:8px;border-radius:6px;width:100%" placeholder="Estoque mínimo" />
      <div style="display:flex;gap:8px">
        <button class="border" style="padding:8px 12px;border-radius:6px" type="submit">Salvar</button>
        <RouterLink class="border" style="padding:8px 12px;border-radius:6px" to="/produtos">Cancelar</RouterLink>
      </div>
    </form>
  </div>
</template>
<script setup>

import { reactive, computed } from 'vue'

import { useRoute, useRouter } from 'vue-router'

import { useProductsStore } from '@/stores/products'

const route = useRoute(); const router = useRouter()

const store = useProductsStore()

const isEdit = computed(() => Boolean(route.params.id))

const existing = computed(() => isEdit.value ? store.byId(route.params.id) : null)

const form = reactive({

  name: existing.value?.name ?? '',

  sku: existing.value?.sku ?? '',

  category: existing.value?.category ?? '',

  price: existing.value?.price ?? 0,

  minStock: existing.value?.minStock ?? 0,

})

function save(){

  if (isEdit.value) store.update(route.params.id, { ...form })

  else store.create({ ...form })

  router.push('/produtos')

}
</script>
