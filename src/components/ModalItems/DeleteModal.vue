<script setup>
    import BaseButton from '../Button/BaseButton.vue'

     const props = defineProps({
        item: {
            type: Object,
        }
    })

    const emit = defineEmits(['cancel-item', 'del-post-item']);
    
    const confirmDel = () => props.item && emit('del-post-item', props.item.id)
    const cancel = () => emit('cancel-item')
    
</script>

<template>
    <Transition name="deleteModal">
        <section @click="cancel" class="fixed inset-0 z-40 bg-black/50
                    flex items-center justify-center">
            <div @click.stop class="bg-[#f3edf7] font-montserrat rounded-2xl 
                    shadow-2xl p-8">
                <h2 class="text-2xl text-center mb-4">
                    Are you sure you want to delete this post?
                </h2>
                <div class="flex justify-center gap-[50px] mt-10">
                    <BaseButton buttonType="Cancel" variant="closeComment"
                                @click="cancel"/>
                    <BaseButton buttonType="Confirm"  variant="addComment"
                                @click="confirmDel"/>
                </div>
            </div>
        </section>
    </Transition>
</template>

<style scoped>
    .deleteModal-enter-active,
    .deleteModal-leave-active {
    transition: all 0.4s ease;
    }

    .deleteModal-enter-from,
    .deleteModal-leave-to {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
    }
</style>