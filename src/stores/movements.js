import { defineStore } from 'pinia'

import { storage } from '@/services/storage'

import { v4 as uuid } from 'uuid'

import { useProductsStore } from './products'

export const useMovementsStore = defineStore('movements', {

    state: () => ({ items: storage.get(storage.KEYS.MOVEMENTS) }),

    actions: {

        persist(){ storage.set(storage.KEYS.MOVEMENTS, this.items) },

        list({ productId } = {}){

            let data = [...this.items].sort((a,b)=> new Date(b.date)-new Date(a.date))

            if (productId) data = data.filter(m => m.productId === productId)

            return data

        },

        entry({ productId, quantity, note }){

            const qty = Number(quantity); if (qty <= 0) throw new Error('Quantidade deve ser > 0')

            const products = useProductsStore(); products.applyStockChange(productId, qty)

            const mv = { id: uuid(), type: 'IN', productId, quantity: qty, note: note ?? '', date: new Date().toISOString() }

            this.items.push(mv); this.persist(); return mv

        },

        exit({ productId, quantity, note }){

            const qty = Number(quantity); if (qty <= 0) throw new Error('Quantidade deve ser > 0')

            const products = useProductsStore(); products.applyStockChange(productId, -qty)

            const mv = { id: uuid(), type: 'OUT', productId, quantity: qty, note: note ?? '', date: new Date().toISOString() }

            this.items.push(mv); this.persist(); return mv

        },

    }

})
