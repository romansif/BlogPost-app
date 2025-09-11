<script setup>
    import BaseButton from '../Button/BaseButton.vue'
    import InteractionMenu from './InteractionMenu.vue';

    const props = defineProps({
        item: {
            type: Object,
        }
    })
    
    const emit = defineEmits(['show-edit-item', 'show-del-item', 'show-comment-item']);

    const showEdit = (id) => emit('show-edit-item', id);
    const showDelete = (id) => emit('show-del-item', id);
    const showComment = (id) => emit('show-comment-item', id)
    
</script>

<template>
    <main class="container centered pt-[30px] font-montserrat">
        <li class="bg-[#f3edf7] w-full h-auto rounded-lg shadow-xl mb-[40px] p-8">
            <div class="flex flex-col space-y-[30px] w-auto">
                <div class="flex">
                    <h2 class="text-3xl">
                        {{ item.title }}
                    </h2>
                    <span class="text-lg ml-auto">
                        {{ new Date(item.date).toLocaleDateString("ru-RU", {
                                hour: "2-digit",
                                minute: "2-digit"
                            })
                        }}
                    </span>
                </div>
                <p class="text-xl line-clamp-5 whitespace-pre-wrap 
                        leading-9 break-words">
                    {{ item.text }}
                </p>
                <div class="flex ml-auto gap-2 text-xl">
                    <router-link :to="`/post/${item.id}`">
                      <BaseButton buttonType="Details" variant="details"/>
                    </router-link>
                    <InteractionMenu @show-edit-item="showEdit(item.id)" 
                            @show-del-item="showDelete(item.id)" 
                            @show-comment-item="showComment(item.id)"/>
                </div>
            </div>
        </li>
    </main>
</template>
