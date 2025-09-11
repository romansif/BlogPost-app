<script setup>
    import BaseButton from '../Button/BaseButton.vue';

    const props = defineProps({
        currentPage: {
            type: Number
        },
        totalPages: {
            type: Number
        }
    })

    const emit = defineEmits(['prev-item', 'next-item'])
    
    const prevPage = () => emit('prev-item')
    const nextPage = () => emit('next-item')
    
</script>

<template>
    <footer class="grid grid-cols-3 items-center p-10">
        <div class="justify-self-start">
            <BaseButton v-if="currentPage > 1" buttonType="Previous" 
                        @click="prevPage" variant="previous"/>
        </div>
        <div class="justify-self-center text-xl">
            <p>
                Page {{ currentPage }} of {{ totalPages }}
            </p>
        </div>
        <div class="justify-self-end">
            <BaseButton v-if="currentPage < totalPages" buttonType="Next" 
                        @click="nextPage" variant="next"/>
        </div>
    </footer>
</template>