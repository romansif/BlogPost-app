<script setup>
    import BaseButton from '../Button/BaseButton.vue'

    const emit = defineEmits(
      [
        'show-add-item', 'sort-new-item', 'sort-old-item', 'clear-search-item'
      ]
    );
    
    const showAdd = () => emit('show-add-item');
    const clearSearch = () => emit('clear-search-item');

    const searchModel = defineModel('search')
    
</script>

<template>
  <nav class="bg-[#A9A9A9] flex items-center font-montserrat px-10 py-7">
    <h1 class="font-bold text-5xl">Blog Post</h1>
    <div class="flex ml-auto gap-2">
      <div class="relative w-[400px]">
        <input v-model="searchModel" type="text" placeholder="Search posts" 
          class="border border-gray-300 rounded 
                p-3 w-[400px] focus:outline-none 
                text-gray-700 placeholder-gray-400">
        <BaseButton v-if="searchModel" @click="clearSearch"
            class="absolute inset-y-0 text-gray-500 right-3">
            <img class="w-[20px]" src="../../assets/icons/reset.svg" alt="">
        </BaseButton>
      </div>
        <BaseButton buttonType="Add" @click="showAdd" variant="addPost">
          <img class="w-[33px]" src="../../assets/icons/add.svg" alt="">
        </BaseButton>
    </div>
  </nav>
</template>
