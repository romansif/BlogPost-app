import { createRouter, createWebHistory } from "vue-router";
import NotFound from "@/pages/NotFound.vue";
import PostList from "@/PostList.vue";
import PostDetails from "@/pages/PostDetails.vue";


const routes = [
    {
        path: '/',
        name: 'Home',
        component: PostList
    },
    {
        path: '/post/:id',
        name: 'Post',
        component: PostDetails,
        props: true
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFound,
        props: true
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
