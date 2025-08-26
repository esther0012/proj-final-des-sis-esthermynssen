<template>
  <table class="w-full" style="border-collapse:collapse">
    <thead>
    <tr>
      <th class="border p-2 text-left">Nome</th>
      <th class="border p-2">SKU</th>
      <th class="border p-2">Categoria</th>
      <th class="border p-2">Estoque</th>
      <th class="border p-2">Mín.</th>
      <th class="border p-2">Preço</th>
      <th class="border p-2">Ações</th>
    </tr>
    </thead>
    <tbody>
    <tr v-for="p in products" :key="p.id">
      <td class="border p-2 text-left">{{ p.name }}</td>
      <td class="border p-2 text-center">{{ p.sku }}</td>
      <td class="border p-2 text-center">{{ p.category }}</td>
      <td class="border p-2 text-center">{{ p.stock ?? 0 }}</td>
      <td class="border p-2 text-center">{{ p.minStock ?? 0 }}</td>
      <td class="border p-2 text-center">R$ {{ (p.price ?? 0).toFixed(2) }}</td>
      <td class="border p-2 text-center">
        <button class="underline" style="margin-right:8px" @click="$emit('edit', p.id)">Editar</button>
        <button class="underline" style="color:#dc2626" @click="$emit('remove', p.id)">Remover</button>
      </td>
    </tr>
    </tbody>
  </table>
</template>
<script setup>

defineProps({ products: { type: Array, default: () => [] } })

defineEmits(['edit','remove'])
</script>
