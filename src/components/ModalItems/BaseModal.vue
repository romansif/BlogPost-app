<script setup>
    import { computed } from 'vue'
    
    import BaseButton from '../Button/BaseButton.vue';

    const emit = defineEmits(
        [
            'cancel-item', 'confirm-item', 'close-item', 
            'clear-title-item', 'clear-text-item'
        ]
    );

    const props = defineProps({
      modalType: {
        type: String
    },
    confirmLabel: {
        type: String,
    },
    errors: {
        type: Object,
        default: () => ({ title: false, text: false })
    }
    })

    const cancel = () => emit('cancel-item');
    const confirm = () => emit('confirm-item');
    const clearTitle = () => emit('clear-title-item')
    const clearText = () => emit('clear-text-item')
    
    const title = defineModel('title');
    const text = defineModel('text');

    const postTitle = computed(() => 
        props.modalType === 'add' ? 'Title' : 'New Title'
    )
    const postText = computed(() => 
        props.modalType === 'add' ? 'Text' : 'New Text'
    )
    const titlePlaceholder = computed(() => 
        props.modalType === 'add' ? 'Add Title' : 'Add New Title'
    )
    const textPlaceholder = computed(() => 
        props.modalType === 'add' ? 'Add Text' : 'Add New Text'
    )
    
</script>

<template>
    <section @click="cancel" class="fixed inset-0 z-40 bg-black bg-opacity-50 
                                flex items-center justify-center">
        <div @click.stop class="bg-white rounded-2xl w-[1300px] p-10 shadow-lg">
            <div>
                <h2 class="text-3xl mb-[30px]">{{ postTitle }}</h2>
                <div class="relative">
                    <textarea v-model="title" @input="errors.title = !title.trim()" 
                            :placeholder="titlePlaceholder"
                            class="w-full h-[80px] border border-black 
                                rounded text-lg focus:outline-none p-5"
                            :class="{ 'border border-red-500': errors.title }">
                    </textarea>
                    <BaseButton v-if="title" @click="clearTitle"
                            class="absolute text-gray-500 right-4 top-4"> 
                        <img class="w-[30px]" src="../../assets/icons/reset.svg" alt="">
                    </BaseButton>
                    <p v-if="errors.title" class="mt-[10px] text-red-500">
                        You have not filled in the Title field.
                    </p>
                </div>

                <h2 class="text-3xl my-[30px]">{{ postText }}</h2>
                <div class="relative">
                    <textarea v-model="text" @input="errors.text = !text.trim()" 
                            :placeholder="textPlaceholder"
                            class="w-full h-[160px] border border-black 
                                rounded text-lg focus:outline-none p-5"
                            :class="{ 'border border-red-500': errors.text }">
                    </textarea>
                    <BaseButton v-if="text" @click="clearText"
                            class="absolute text-gray-500 right-4 top-4"> 
                        <img class="w-[30px]" src="../../assets/icons/reset.svg" alt="">
                    </BaseButton>
                    <p v-if="errors.text" class="mt-[10px] text-red-500">
                        You have not filled in the Text field.
                    </p>
                </div>
            </div>
            <div class="flex justify-end gap-4 mt-[30px] text-2xl">
                <BaseButton buttonType="Cancel" @click="cancel"
                            variant="cancel" />
                <BaseButton buttonType="Confirm" @click="confirm" 
                            variant="confirm" />
            </div>
        </div>
    </section>
</template>
