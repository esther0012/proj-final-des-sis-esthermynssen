<template>
  <div class="space-y-6">
    <h2 class="text-xl font-bold">Relatórios</h2>
    <section>
      <h3 class="font-semibold" style="margin-bottom:8px">Produtos com baixo estoque</h3>
      <ul style="padding-left:20px;list-style:disc">
        <li v-for="p in low" :key="p.id">

          {{ p.name }} — estoque {{ p.stock ?? 0 }} / mínimo {{ p.minStock ?? 0 }}
        </li>
        <li v-if="!low.length">Nenhum produto abaixo do mínimo.</li>
      </ul>
    </section>
    <section>
      <h3 class="font-semibold" style="margin-bottom:8px">Total de itens por categoria</h3>
      <ul style="padding-left:20px;list-style:disc">
        <li v-for="(sum, cat) in catTotals" :key="cat">{{ cat || 'Sem categoria' }}: {{ sum }}</li>
      </ul>
    </section>
    <section>
      <h3 class="font-semibold" style="margin-bottom:8px">Movimentações recentes</h3>
      <ul style="padding-left:20px;list-style:disc">
        <li v-for="m in recent" :key="m.id">

          {{ new Date(m.date).toLocaleString() }} — {{ m.type === 'IN' ? 'Entrada' : 'Saída' }}

          de {{ m.quantity }} em {{ productName(m.productId) }}
        </li>
        <li v-if="!recent.length">Nenhuma movimentação.</li>
      </ul>
    </section>
  </div>
</template>
<script setup>

import { computed } from 'vue'

import { useProductsStore } from '@/stores/products'

import { useMovementsStore } from '@/stores/movements'

const products = useProductsStore()

const movements = useMovementsStore()

const low = computed(() => products.items.filter(p => (p.minStock ?? 0) > (p.stock ?? 0)))

const catTotals = computed(() => {

  const map = {}

  for (const p of products.items) {

    map[p.category ?? ''] = (map[p.category ?? ''] ?? 0) + (p.stock ?? 0)

  }

  return map

})

const recent = computed(() => movements.list().slice(0, 10))

function productName(id){ return products.byId(id)?.name ?? '—' }
</script>
