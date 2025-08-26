<template>
  <div class="space-y-4">
    <div style="display:flex;gap:8px">
      <input v-model="q" placeholder="Buscar por nome, SKU ou categoria" class="border" style="padding:8px;flex:1;border-radius:6px" />
      <RouterLink to="/produtos/novo" class="border" style="padding:8px 12px;border-radius:6px">Novo</RouterLink>
    </div>
    <ProductTable :products="filtered" @edit="goEdit" @remove="removeOne" />
  </div>
</template>
<script setup>

import { ref, computed } from 'vue'

import { useProductsStore } from '@/stores/products'

import ProductTable from '@/components/ProductTable.vue'

import { useRouter } from 'vue-router'

const router = useRouter()

const products = useProductsStore()

const q = ref('')

const filtered = computed(() => products.list({ q: q.value }))

function goEdit(id){ router.push(`/produtos/${id}`) }

function removeOne(id){ products.remove(id) }
</script>
