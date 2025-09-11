<script setup>
  import CommentItem from './CommentItem.vue';

  const props = defineProps({
    comments: {
      type: Array
    }
  })
  
  const emit = defineEmits(['del-comment-item']);
  
  const delComment = (id) => emit('del-comment-item', id)
  
</script>

<template>
    <div class="flex items-center mt-5"> 
        <p class="font-bold text-3xl whitespace-pre-line leading-8 ">
            Comments: 
        </p>
    </div>
    <transition-group tag="ul" name="comments" class="comments">
          <CommentItem v-for="comment in comments" :key="comment.id" :comment="comment" 
                      @del-comment-item="delComment"/>
    </transition-group>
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

