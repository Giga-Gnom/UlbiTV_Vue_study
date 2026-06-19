import Main from "@/page/Main.vue";
import PostIdPage from "@/page/PostIdPage.vue";
import Postpage from "@/page/Postpage.vue";
import PostPageWithStore from "@/page/PostPageWithStore.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    {
        path: '/',
        component: Main
    },
    {
        path: '/posts',
        component: Postpage
    },
    {
        path: '/posts/:id',
        component: PostIdPage
    },
    {
        path: '/store',
        component: PostPageWithStore
    },
]

const router = createRouter({
    routes,
    history: createWebHistory()
}
)

export default router