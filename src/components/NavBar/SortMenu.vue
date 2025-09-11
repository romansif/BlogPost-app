<script setup>
    import BaseButton from '@/components/Button/BaseButton.vue'

    const emit = defineEmits(['sort-new-item', 'sort-old-item'])

    const sortByNew = () => emit('sort-new-item')
    const sortByOld = () => emit('sort-old-item')
    
</script>

<template>
  <div class="flex justify-end pr-[75px] pt-[30px]">
    <div class="flex items-center bg-[#f3edf7] w-[165px] h-[60px] rounded-lg">
      <BaseButton buttonType="By Newest" @click="sortByNew" variant="date">
        <img class="w-[30px] h-[30px]" src="../../assets/icons/up.svg" alt="up">
      </BaseButton>
      <span class="text-lg">Sort by</span>
      <BaseButton buttonType="By Oldest"@click="sortByOld" variant="date">
        <img class="w-[30px] h-[30px]" src="../../assets/icons/down.svg" alt="down">
      </BaseButton>
    </div>
  </div>
</template>

