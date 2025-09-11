<script setup>
    import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'
    
    import BaseButton from '../Button/BaseButton.vue'

    const emit = defineEmits(['show-edit-item', 'show-del-item', 'show-comment-item']);

    const showEdit = () => emit('show-edit-item');
    const showDelete = () => emit('show-del-item');
    const showComment = () => emit('show-comment-item')

</script>

<template>
    <div class="relative inline-block text-left">
        <Menu as="div">
            <MenuButton>
                <img class="w-[40px] h-[40px]" src="../../assets/icons/interaction.png" alt="">
            </MenuButton>
            <transition
                enter-active-class="transition ease-out duration-100"
                enter-from-class="transform opacity-0 scale-95"
                enter-to-class="transform opacity-100 scale-100"
                leave-active-class="transition ease-in duration-75"
                leave-from-class="transform opacity-100 scale-100"
                leave-to-class="transform opacity-0 scale-95">

                <MenuItems class="absolute bg-[#f3edf7] w-40 right-0 shadow-lg rounded
                            ring-1 ring-black/5 focus:outline-none mt-4">
                    <MenuItem>
                        <BaseButton buttonType="Add Comment" @click="showComment" 
                                    variant="commentPost"/>
                    </MenuItem>
                    <MenuItem>
                        <BaseButton buttonType="Edit" @click="showEdit"
                                    variant="editPost"/>
                    </MenuItem>
                    <MenuItem>
                        <BaseButton buttonType="Delete" @click="showDelete"
                                variant="deletePost"/>
                    </MenuItem>
                </MenuItems>
                
            </transition>
        </Menu>
    </div>
</template>