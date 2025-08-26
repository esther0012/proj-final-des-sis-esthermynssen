<template>
  <div class="space-y-6">
    <h2 class="text-xl font-bold">Movimentações</h2>
    <MovementForm @made="noop" />
    <div>
      <h3 class="font-semibold" style="margin:8px 0">Histórico</h3>
      <table class="w-full" style="border-collapse:collapse">
        <thead>
        <tr>
          <th class="border p-2">Data</th>
          <th class="border p-2">Tipo</th>
          <th class="border p-2">Produto</th>
          <th class="border p-2">Qtd</th>
          <th class="border p-2">Obs</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="m in list" :key="m.id">
          <td class="border p-2">{{ new Date(m.date).toLocaleString() }}</td>
          <td class="border p-2 text-center">{{ m.type === 'IN' ? 'Entrada' : 'Saída' }}</td>
          <td class="border p-2">{{ productName(m.productId) }}</td>
          <td class="border p-2 text-center">{{ m.quantity }}</td>
          <td class="border p-2">{{ m.note }}</td>
        </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script setup>

import { computed } from 'vue'

import { useMovementsStore } from '@/stores/movements'

import { useProductsStore } from '@/stores/products'

import MovementForm from '@/components/MovementForm.vue'

const movements = useMovementsStore()

const products = useProductsStore()

const list = computed(() => movements.list())

function productName(id){ return products.byId(id)?.name ?? '—' }

function noop(){}
</script>
