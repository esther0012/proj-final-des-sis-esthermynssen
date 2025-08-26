import { defineStore } from 'pinia'
import { storage } from '@/services/storage'
import { v4 as uuid } from 'uuid'

export const useProductsStore = defineStore('products', {

    state: () => ({ items: storage.get(storage.KEYS.PRODUCTS) }),

    getters: {
        byId: (s) => (id) => s.items.find(p => p.id === id),
    },

    actions: {
        persist(){ storage.set(storage.KEYS.PRODUCTS, this.items) },
        list({ q } = {}) {
            let data = [...this.items]
            if (q) {
                const s = q.toLowerCase()
                data = data.filter(p =>
                    p.name.toLowerCase().includes(s) ||
                    (p.sku ?? '').toLowerCase().includes(s) ||
                    (p.category ?? '').toLowerCase().includes(s)
                )
            }
            return data
        },

        create(payload){
            const item = {

                id: uuid(),
                name: payload.name,
                sku: payload.sku ?? '',
                category: payload.category ?? '',
                minStock: Number(payload.minStock ?? 0),
                stock: Number(payload.stock ?? 0),
                price: Number(payload.price ?? 0),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            }
            this.items.push(item); this.persist(); return item

        },

        update(id, patch){
            const i = this.items.findIndex(p => p.id === id)
            if (i === -1) throw new Error('Produto não encontrado')
            this.items[i] = { ...this.items[i], ...patch, updatedAt: new Date().toISOString() }
            this.persist()
        },

        remove(id){ this.items = this.items.filter(p => p.id !== id); this.persist() },
        applyStockChange(id, delta){
            const prod = this.items.find(p => p.id === id)
            if (!prod) throw new Error('Produto não encontrado')
            const newStock = Number(prod.stock ?? 0) + Number(delta)
            if (newStock < 0) throw new Error('Operação inválida: saldo não pode ficar negativo')
            prod.stock = newStock; prod.updatedAt = new Date().toISOString(); this.persist()
            return prod
        }
    }
})
