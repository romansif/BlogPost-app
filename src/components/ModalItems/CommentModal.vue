<script setup>
    import BaseButton from '../Button/BaseButton.vue'

    const props = defineProps({
        errors: {
        type: Object,
        default: () => ({ commentInput: false, commentNameInput: false })
    }
    })

    const commentInput = defineModel('comment');
    const commentNameInput = defineModel('name');

    const emit = defineEmits(
        [
            'add-comment-item', 'cancel-item', 'close-item', 
            'clear-name-item',  'clear-text-item'
        ]
    );
    
    const addComent = (id) => emit('add-comment-item', id);
    const cancelComment = () => emit('cancel-item')
    const clearName = () => emit('clear-name-item')
    const clearText = () => emit('clear-text-item')
    
</script>

<template>
    <Transition name="commentModal">
        <section @click="cancelComment" class="fixed inset-0 z-40 bg-black/50
                    flex items-center justify-center">
            <div @click.stop class="bg-white font-montserrat rounded-2xl shadow-2xl 
                    w-[600px] max-h-[500px] p-8">
                <h2 class="text-2xl mb-5">Comment</h2>
                <div class="flex flex-col border-black mt-8 pb-7">
                    <div class="relative mb-8">
                        <input v-model="commentNameInput" type="text" placeholder="Add name" 
                            @input="errors.commentNameInput = !commentNameInput.trim()" 
                            class="w-full text-black placeholder-gray-700 
                                    border-0 border-b-2 border-gray-500 
                                    focus:outline-none focus:border-gray-700 
                                    mb-[20px] p-[15px]"
                            :class="{ 'border border-red-500': errors.commentNameInput }">
                            <BaseButton v-if="commentNameInput" @click="clearName"
                                    class="absolute text-gray-500 right-2 top-4"> 
                                <img class="w-[25px]" src="../../assets/icons/reset.svg" alt="">
                            </BaseButton>
                        <p v-if="errors.commentNameInput" class="mb-[30px] text-red-500">
                            You have not filled in the Name field.
                        </p>
                    </div>
                    <div class="relative">
                        <input v-model="commentInput" type="text" placeholder="Add comment" 
                            @input="errors.commentInput = !commentInput.trim()" 
                            class="w-full text-black placeholder-gray-700 
                                    border-0 border-b-2 border-gray-500 
                                    focus:outline-none focus:border-gray-700 
                                    mb-[20px] p-[15px]"
                            :class="{ 'border border-red-500': errors.commentInput }">
                            <BaseButton v-if="commentInput" @click="clearText"
                                    class="absolute text-gray-500 right-2 top-4"> 
                                <img class="w-[25px]" src="../../assets/icons/reset.svg" alt="">
                            </BaseButton>
                        <p v-if="errors.commentInput" class="mt-[10px] text-red-500">
                            You have not filled in the Text field.
                        </p>
                    </div>
                </div>
                <div class="flex justify-end gap-5">
                    <BaseButton buttonType="Cancel" variant="closeComment"
                                @click="cancelComment"/>
                    <BaseButton buttonType="Confirm"  variant="addComment"
                                @click="addComent(id)"/>
                </div>
            </div>
        </section>
    </Transition>
</template>

<style scoped>
    .commentModal-enter-active,
    .commentModal-leave-active {
    transition: all 0.4s ease;
    }

    .commentModal-enter-from,
    .commentModal-leave-to {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
    }
</style>