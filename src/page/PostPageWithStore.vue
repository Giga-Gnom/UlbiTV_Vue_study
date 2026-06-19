<template>
    <div>
        <my-input 
            v-model="searchedQuery" 
            placeholder="search....."
        />
        
        <div class="app__btns">
            <my-button @click="showDialog">Создать пост</my-button>
            <my-select
                v-model="selectedSort"
                :options="sortOptions"
            />
        </div>
        
        <my-dialog v-model:show="dialogVisible">
            <PostForm @create="createPost"/>
        </my-dialog>
        
        <PostList 
            v-if="!isPostsLoading" 
            :posts="sortedAndSearchedPosts" 
            @remove="removePost"
        />
        <div v-else>Loading.............................</div>
        
        <div v-intersection="loadMorePosts" class="observe"></div>
    </div>
</template>

<script lang="ts">
import { mapState, mapGetters, mapMutations, mapActions } from 'vuex'
import PostForm from '@/components/PostForm.vue'
import PostList from '@/components/PostList.vue'

interface Post {
    id: number
    title: string
    body: string
    userId?: number
}

export default {
    name: 'App',
    components: {
        PostForm,
        PostList
    },
    computed: {
        ...mapState('post', [
            'posts',
            'dialogVisible',
            'isPostsLoading',
            'selectedSort',
            'sortOptions',
            'searchedQuery',
            'page',
            'totalPages'
        ]),
        
        ...mapGetters('post', [
            'sortedPosts',
            'sortedAndSearchedPosts'
        ])
    },
    methods: {
        ...mapMutations('post', [
            'setSearchQuery',
            'setSelectedSort',
            'setDialogVisible'
        ]),
        
        ...mapActions('post', [
            'fetchPosts',
            'loadMorePosts',
            'createPost',
            'deletePost'
        ]),
        
        showDialog() {
            this.setDialogVisible(true)
        },
        
        createPost(post: Post) {
            this.createPost(post)
        },
        
        removePost(post: Post) {
            this.deletePost(post)
        }
    },
    mounted() {
        this.fetchPosts()
    }
}
</script>

<style scoped>
.app__btns {
    display: flex;
    justify-content: space-between;
    margin: 20px 0;
}

.observe {
    height: 30px;
    background: gray;
    margin: 20px 0;
}
</style>