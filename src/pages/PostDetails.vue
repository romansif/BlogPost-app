<script setup>
    import { ref, onMounted } from 'vue'
    
    import Comments from './Comments.vue';
    import BaseButton from '@/components/Button/BaseButton.vue';

    const props = defineProps({
      id: String
    })

    const post = ref(null)
    const loading = ref(false)

    const urlPost = ref(`http://localhost:3000/posts/${props.id}`)

    const showPost = async () => {
      loading.value = true;
        try{
            const res = await fetch(urlPost.value);
            if(!res.ok){
              throw new Error(`Ошибка HTTP: ${res.status}`);
            }
            post.value = await res.json()
        }catch(error){
            console.log('Не удалось загрузить данные о посте:', error);
            alert('Произошла ошибка при загрузке данных поста');
        }finally{
            loading.value = false
        }
    }


    const delComment = async (commentId) => {
      try{
        if(!post.value) return;
        const updatedComments = post.value.comments.filter(c => c.id !== commentId);

        const updatedPost = {
          ...post.value,
          comments: updatedComments
        }
        const res = await fetch(urlPost.value, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedPost)
        })
        if(!res.ok){
          throw new Error(`Ошибка HTTP: ${res.status}`);
        }
        post.value = updatedPost
      }catch(error){
        console.log('Не удалось удалить комментарий поста:', error);
        alert('Произошла ошибка при удалении комментария поста');
      }
    }
    onMounted(showPost)
</script>

<template>
  <Transition name="post">
    <section v-if="post" class="flex justify-center items-center">
      <div class="w-screen max-h-screen font-montserrat p-8 
                  overflow-y-auto scroll-hide">
        <div class="flex items-center border-b border-black mb-6 pb-7">
          <h2 class="font-bold text-4xl text-gray-800 px-3">{{ post.title }}</h2>
          <span class="text-xl text-gray-700 ml-auto px-3">
            {{ 
              new Date(post.date).toLocaleDateString("ru-RU", {
                    hour: "2-digit",
                    minute: "2-digit"
                  }) 
            }}
          </span>
        </div>
        <p class="text-gray-700 text-xl whitespace-pre-line leading-8 px-7">
          {{ post.text }}
        </p>
        <div class="flex justify-end gap-8 mt-7 text-xl">
          <router-link to="/">
            <BaseButton buttonType="Back" variant="closeComment" />
          </router-link>
        </div>
        <Comments :comments="post.comments" @del-comment-item="delComment"/>
      </div>
    </section>
  </Transition>
</template>

<style scoped>
    .post-enter-active,
    .post-leave-active {
    transition: all 0.4s ease;
    }

    .post-enter-from,
    .post-leave-to {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
    }
</style>

