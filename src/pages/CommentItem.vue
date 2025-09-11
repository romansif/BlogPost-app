<script setup>
  import BaseButton from '@/components/Button/BaseButton.vue';

  const props = defineProps({
    comment: {
      type: Object
    }
  })
  
  const emit = defineEmits(['del-comment-item']);
  
  const delComment = (id) => emit('del-comment-item', id)
  
</script>

<template>
    <li class="mb-[20px]">
        <div class="flex flex-end">
            <span class="ml-auto text-xl text-gray-700 px-3">
                {{ 
                    new Date(comment.date).toLocaleDateString("ru-RU", {
                            hour: "2-digit",
                            minute: "2-digit"
                    })
                }}
            </span>
        </div>
        <div class="flex flex-col border-b border-black gap-4">
            <h2 class="font-bold text-2xl text-black mx-3">{{ comment.user }}:</h2>
            <p class="text-lg text-gray-700 leading-8 px-7">{{ comment.text }}</p>
            <BaseButton buttonType="deleteComment" variant="deleteComment"
                        @click="delComment(comment.id)">
                <img class="w-[35px] mx-3 my-2" src="../assets/icons/delete.svg" alt="">
            </BaseButton>
        </div>
    </li>
</template>

<style scoped> 
    .comments-enter-active,
    .comments-leave-active {
    transition: all 0.5s ease;
    }
    .comments-enter-from,
    .comments-leave-to {
    opacity: 0;
    transform: translateX(30px);
    }
    .comments-move {
        transition: transform 0.5s ease;
    }
</style>