<script setup>

    const props = defineProps({
    buttonType: {
        type: String,
        default: 'Confirm'
    },
    variant: {
        type: String,
        default: 'Сonfirm',
    }
    })

    const variantClasses = {
        confirm: 'bg-blue-600 text-white rounded px-6 py-2',
        cancel: 'bg-red-600 text-white rounded px-7 py-2',
        commentPost: 'w-full text-left px-4 py-2',
        editPost: 'w-full text-left text-purple-600 px-4 py-2',
        details: 'bg-blue-600 text-white rounded px-7 py-2',
        deletePost: 'w-full text-left text-red-600 px-4 py-2',
        date: 'px-3 py-1',
        addPost: 'bg-white rounded p-2',
        previous: 'bg-gray-700 rounded text-white text-lg px-7 py-2 ',
        next: 'bg-gray-700 rounded text-white text-lg px-[42px] py-2',
        closeComment: 'bg-red-600 text-white rounded px-5 py-2',
        addComment: 'bg-blue-600 text-white rounded px-4',
        deleteComment: 'ml-auto',
    }
</script>

<template>
  <button :class="['', variantClasses[variant]]">
    <slot>{{ buttonType }}</slot>
  </button>
</template>