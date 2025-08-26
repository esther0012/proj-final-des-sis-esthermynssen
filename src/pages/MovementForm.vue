<template>
  <form style="display:flex;gap:8px;align-items:end;flex-wrap:wrap" @submit.prevent="submit">
    <select v-model="productId" class="border" style="padding:8px;border-radius:6px">
      <option disabled value="">Selecione o produto</option>
      <option v-for="p in prods" :key="p.id" :value="p.id">

        {{ p.name }} (Estoque: {{ p.stock ?? 0 }})
      </option>
    </select>
    <select v-model="type" class="border" style="padding:8px;border-radius:6px">
      <option value="IN">Entrada</option>
      <option value="OUT">Saída</option>
    </select>
    <input v-model.number="quantity" type="number" min="1" class="border" style="padding:8px;border-radius:6px;width:110px" placeholder="Qtd" />
    <input v-model="note" class="border" style="padding:8px;border-radius:6px;min-width:280px;flex:1" placeholder="Observação" />
    <button class="border" style="padding:8px 12px;border-radius:6px" type="submit">Lançar</button>
  </form>
  <p v-if="error" style="color:#dc2626;margin-top:8px">{{ error }}</p>
</template>
<script setup>

import { ref, computed } from 'vue'

import { useProductsStore } from '@/stores/products'

import { useMovementsStore } from '@/stores/movements'

const products = useProductsStore()

const movements = useMovementsStore()

const prods = computed(() => products.list())

const productId = ref('')

const type = ref('IN')

const quantity = ref(1)

const note = ref('')

const error = ref('')

const emit = defineEmits(['made'])

function submit(){

  error.value = ''

  try {

    if (!productId.value) throw new Error('Selecione um produto')

    if (Number(quantity.value) <= 0) throw new Error('Quantidade deve ser > 0')

    if (type.value === 'IN')

      movements.entry({ productId: productId.value, quantity: quantity.value, note: note.value })

    else

      movements.exit({ productId: productId.value, quantity: quantity.value, note: note.value })

    productId.value = ''; quantity.value = 1; note.value = ''; type.value = 'IN'

    emit('made')

  } catch(e){ error.value = e.message }

}
</script>
