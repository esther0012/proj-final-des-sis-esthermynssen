<template>
  <div class="min-h-screen">
    <header style="border-bottom:1px solid #e5e7eb">
      <nav style="max-width:960px;margin:0 auto;padding:12px;display:flex;gap:12px">
        <RouterLink to="/produtos">Produtos</RouterLink>
        <RouterLink to="/movimentacoes">Movimentações</RouterLink>
        <RouterLink to="/relatorios">Relatórios</RouterLink>
      </nav>
    </header>
    <main style="max-width:960px;margin:0 auto;padding:16px">
      <router-view/>
    </main>
  </div>
</template>
<script setup>
</script>
