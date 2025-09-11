<script setup>
    import { ref, onMounted, computed, watch } from 'vue'
    import { useDebounce } from "@vueuse/core"
    
    import NavBar from './components/NavBar/NavBar.vue';
    import SortMenu from './components/NavBar/SortMenu.vue';
    import MainUl from './components/Main/MainUl.vue';
    import Loader from './components/Loader/Loading.vue'
    import BaseModal from './components/ModalItems/BaseModal.vue';
    import DeleteModal from './components/ModalItems/DeleteModal.vue';
    import CommentModal from './components/ModalItems/CommentModal.vue';
    import AppLayout from './layouts/AppLayout.vue';
    import Pagination from './components/Footer/Pagination.vue';
    import SearchPostNotFound from './components/Main/SearchPostNotFound.vue';

    const url = ref('http://localhost:3000/posts')
    const loading = ref(false)

    const postsList = ref([])
    const postId = ref(null)

    const modalType = ref('add')

    const modalVisible = ref(false)
    const deleteModalVisible = ref(false)
    const commentModalVisible = ref(false)

    const title = ref('')
    const text = ref('')

    const commentInput = ref('')
    const commentNameInput = ref('')
    const searchInput = ref('')

    const errors = ref({
        title: false,
        text: false,

        commentInput: false,
        commentNameInput: false,
    })

    const validatePost = () => {
        errors.value.title = !title.value.trim()
        errors.value.text = !text.value.trim()
        return !errors.value.title && !errors.value.text
    }

    const validateComment = () => {
        errors.value.commentInput = !commentInput.value.trim()
        errors.value.commentNameInput = !commentNameInput.value.trim()
        return !errors.value.commentInput && !errors.value.commentNameInput
    }
    
    const pageBeforeSearch = ref(1)
    const currentPage = ref(1)
    const limit = 4

    const debouncedSearch = useDebounce(searchInput, 700)

    const clearSearchField = () => {
        searchInput.value = ''
    }
    const clearTitleField = () => {
        title.value = ''
    }
    const clearTextField = () => {
        text.value = ''
        commentInput.value = ''
    }
    const clearNameField = () => {
        commentNameInput.value = ''
    }
    
    const searchedPosts = computed(() => {
        if (!debouncedSearch.value){
            return postsList.value
        }
            const query = debouncedSearch.value.toLowerCase()
            return postsList.value.filter(post =>
                post.title.toLowerCase().includes(query) ||
                post.text.toLowerCase().includes(query) ||
                post.date.toLowerCase().includes(query)
            )
    })
    watch(debouncedSearch, (newVal, oldVal) => {
        if(newVal && !oldVal){
            pageBeforeSearch.value = currentPage.value
            currentPage.value = 1
        }else if(!newVal && oldVal){
            currentPage.value = pageBeforeSearch.value
        }
    })


    const sortPostsByNew = async () => {
        const res = await fetch(url.value)
        const data = await res.json()
        postsList.value = data.sort((a, b) => new Date(b.date) - new Date(a.date))
    }
    const sortPostsByOld = async () => {
        const res = await fetch(url.value)
        const data = await res.json()
        postsList.value = data.sort((a, b) => new Date(a.date) - new Date(b.date))
    }


    const paginatedPosts = computed(() => {
        const start = (currentPage.value - 1) * limit
        const end = start + limit
        return searchedPosts.value.slice(start, end)
    })
    const totalPages = computed(() => Math.ceil(searchedPosts.value.length / limit))

    const nextPage = () => {
        if (currentPage.value < totalPages.value) currentPage.value++
    }
    const prevPage = () => {
        if (currentPage.value > 1) currentPage.value--
    }


    const showPosts = async () => {
        loading.value = true;
        try{    
            const res = await fetch(url.value);
            if(!res.ok){
                throw new Error(`Ошибка HTTP: ${res.status}`);
            }
            const data = await res.json();
            postsList.value = data.sort((a, b) => new Date(b.date) - new Date(a.date))
        }catch(error){
            console.log('Не удалось загрузить посты:', error);
            alert('Произошла ошибка при загрузке постов');
        }finally{
            loading.value = false
        }
    };


    const showAddModal = () => {
        modalType.value = 'add';
        modalVisible.value = true
    };
    const addBtn = async () => {
        if(!validatePost()) return

        loading.value = true;
        try{
            const postTitle = title.value.trim();
            const postText = text.value.trim();

                const res = await fetch(url.value, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        title: postTitle,
                        date: new Date(),
                        text: postText,
                        comments: []
                    })
                })
                if(!res.ok){
                    throw new Error(`Ошибка HTTP: ${res.status}`);
                }
                const newPost = await res.json();
                postsList.value.unshift(newPost);
                modalVisible.value = false;
        }catch(error){
            console.log('Не удалось загрузить новый пост:', error);
            alert('Произошла ошибка при добавлении нового поста');
        }finally{
            loading.value = false;
            title.value = '';
            text.value = ''
        }
    };
    const hideModal = () => {
        modalVisible.value = false
   
        title.value = '';
        text.value = '';

        errors.value.title = false;
        errors.value.text = false;
    };


    const showEditModal = (id) => {
        const post = postsList.value.find(p => p.id === id);
        if(!post) return;

        postId.value = id;

        title.value = post.title;
        text.value = post.text;

        modalType.value = 'edit';
        modalVisible.value = true
    };
    const editBtn = async () => {
        if(!validatePost()) return 

        loading.value = true;
        try{
            if(!postId.value) return
            const post = postsList.value.find(p => p.id === postId.value);
            if(!post) return;
            
            const newPostTitle = title.value.trim();
            const newPostText = text.value.trim();

                const updatedPost = {
                    ...post,
                    title: newPostTitle,
                    text: newPostText,
                    date: new Date()
                }
                await fetch(`${url.value}/${postId.value}`, {
                    method: 'PUT',
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(updatedPost)
                })
                showPosts()
    
                postId.value = null;
                modalVisible.value = false;
        }catch(error){
            console.log('Не удалось обновить пост:', error);
            alert('Произошла ошибка при обновлении поста');
        }finally{
            loading.value = false;
        }
    };


    const showDelModal = (id) => {
        postId.value = id; 

        deleteModalVisible.value = true
    }
    const delBtn = async (id) => {
        modalType.value = 'del';
        try{
            await fetch(`${url.value}/${id}`, {
                method: "DELETE"
            })
            showPosts()

            deleteModalVisible.value = false
        }catch(error){
            console.log('Не удалось удалить пост:', error);
            alert('Произошла ошибка при удалении поста');
        }
    };
    const hideDelModal = () => {
        deleteModalVisible.value = false
    }


    const showCommentModal = (id) => {
        postId.value = id;
        
        commentModalVisible.value = true
    };
    const addComment = async () => {
        if(!validateComment()) return

        loading.value = true;
        try{
            if(!postId.value) return
            const post = postsList.value.find(p => p.id === postId.value);
            if (!post) return;

            const name = commentNameInput.value.trim();
            const comment = commentInput.value.trim();

                const updatedPost = {
                    ...post,
                    comments: [...post.comments, {
                        id: Date.now(),
                        user: name,
                        text: comment,
                        date: new Date()
                    }]
                }
                const res = await fetch(`${url.value}/${postId.value}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedPost)
                })
                if(!res.ok){
                    throw new Error(`Ошибка HTTP: ${res.status}`);
                }
                showPosts()

                commentModalVisible.value = false;
                commentInput.value = '';
                commentNameInput.value = '';
        }catch(error){
            console.log('Не удалось добавить комментарий:', error);
            alert('Произошла ошибка при добавлении комментария');
        }finally{
            loading.value = false
        }
    };
    const hideCommentModal = () => {
        commentModalVisible.value = false

        errors.value.commentInput = false;
        errors.value.commentNameInput = false;
    };

    
    const currentPost = computed(() => 
        postsList.value.find(p => p.id === postId.value) || null
    );

    
    const baseButton = async () => {
        if(modalType.value === 'add'){
            await addBtn()
        }else if (modalType.value === 'edit'){
            await editBtn()
        }else if (modalType.value === 'del' && postId.value){
            await delBtn(postId.value)
        }
    };
onMounted(showPosts)
</script>

<template> 
    <NavBar v-model:search="searchInput" @sort-new-item="sortPostsByNew" 
            @sort-old-item="sortPostsByOld" @show-add-item="showAddModal"
            @clear-search-item="clearSearchField"/>

    <Loader v-if="loading"/>

    <AppLayout>
        <SortMenu v-if="searchedPosts.length > 0" @sort-new-item="sortPostsByNew" 
                    @sort-old-item="sortPostsByOld"/>
        
        <transition-group v-if="searchedPosts.length > 0" tag="ul" name="list" class="list">
            <MainUl v-for="item in paginatedPosts" :key="item.id" :item="item"
                    @show-edit-item="showEditModal" @show-del-item="showDelModal" 
                    @show-comment-item="showCommentModal"/>
        </transition-group>

        <Transition name="modal">
            <CommentModal v-show="commentModalVisible" :comments="currentPost?.comments"
                    @add-comment-item="addComment" @cancel-item="hideCommentModal" 
                    @clear-name-item="clearNameField" @clear-text-item="clearTextField" 
                    v-model:comment="commentInput" v-model:name="commentNameInput"
                    :errors="errors"/>
        </Transition>
    
        <Transition name="modal">
            <BaseModal v-show="modalVisible" v-model:title="title" v-model:text="text" 
                    @clear-title-item="clearTitleField" @clear-text-item="clearTextField"
                    @cancel-item="hideModal" @confirm-item="baseButton"
                    :modalType="modalType" :errors="errors"/>
        </Transition>

        <Transition name="modal">
            <DeleteModal v-show="deleteModalVisible" :item="currentPost" 
                    @cancel-item="hideDelModal" @del-post-item="delBtn"/>
        </Transition>
        
        <Pagination v-if="searchedPosts.length > 0" :totalPages="totalPages" 
                    @prev-item="prevPage" @next-item="nextPage"
                    :currentPage="currentPage"/>

        <SearchPostNotFound v-else/>
    </AppLayout>
</template>

<style scoped>
    .modal-enter-active,
    .modal-leave-active {
    transition: opacity 0.5s ease;
    }

    .modal-enter-from,
    .modal-leave-to {
    opacity: 0;
    }

    .list-enter-active,
    .list-leave-active {
    transition: all 0.5s ease;
    }

    .list-enter-from,
    .list-leave-to {
    opacity: 0;
    transform: translateX(30px);
    }

    .list-move {
        transition: transform 0.5s ease;
    }
</style>

