<template>
    <div>
        <h1>Стрнаица с постами</h1>
        <my-input v-model="searchedQuery" placeholder="search....."></my-input>
        <div class="app__btns">
            <my-button @click="showDialog">Создать пост</my-button>
            <my-select
            v-model="selectedSort"
            :options="sortOptions"
            ></my-select>
        </div>
        <my-dialog v-model:show="dialogVisible">
            <PostForm @create="createPost"/>
        </my-dialog>
        <PostList v-if="!isPostsLoading" :posts="sortedAndSearchedPosts" @remove="removePost"/>
        <div v-else>Loading.............................</div>
        <div v-intersection="loadMorePosts" class="observe"></div>
        <!-- <div class="page__wrapper">
            <div v-for="pageNumber in totalPages" :key="pageNumber" class="page" :class="{
                'current-page': pageNumber === page
            }"
            @click="changePage(pageNumber)"
            >{{ pageNumber }}</div>
        </div> -->
    </div>
</template>

<script lang="ts">
interface Post {
    id: Number,
    title: String,
    body: String,
    userId?: Number
}
import PostForm from '@/components/PostForm.vue';
import PostList from '@/components/PostList.vue';
import axios from 'axios';
    export default {
        components:{
            PostForm, PostList
        },
        data(){
            return{
                posts: [] as Post[],
                title: '',
                body: '',
                dialogVisible: false,
                isPostsLoading: false,
                selectedSort: "",
                sortOptions:[
                    {value:"title", name: "по названию"},
                    {value:"body", name: "по описанию"}
                ],
                searchedQuery: '',
                page: 1,
                limit: 10,
                totalPages: 0
            }
        },
        methods:{
            createPost(post:Post){
                this.posts.push(post)
                this.dialogVisible = false
            },
            removePost(post:any){
                this.posts = this.posts.filter(p => p.id !== post.id)
            },
            showDialog(){
                this.dialogVisible = true
            },
            async fetchPosts(){
                try{
                    this.isPostsLoading = true
                    const response = await axios.get("https://jsonplaceholder.typicode.com/posts/", {
                        params: {
                            _page: this.page,
                            _limit: this.limit
                        }
                    })
                    this.totalPages = Math.ceil(response.headers['x-total-count'] / this.limit)
                    this.posts = response.data
                    console.log(response)
                } catch (error){
                    alert(error)
                } finally{
                    this.isPostsLoading = false
                }
            },
            async loadMorePosts(){
                try{
                    this.page++
                    const response = await axios.get("https://jsonplaceholder.typicode.com/posts/", {
                        params: {
                            _page: this.page,
                            _limit: this.limit
                        }
                    })
                    this.totalPages = Math.ceil(response.headers['x-total-count'] / this.limit)
                    this.posts = [...this.posts, ...response.data]
                    console.log(response)
                } catch (error){
                    alert(error)
                }
            },
            // changePage(pageNumber){
            //     this.page = pageNumber
            // }
        },
        mounted(){
            this.fetchPosts()
        },
        computed:{
            sortedPosts(){

                if (!this.selectedSort) return this.posts

                return [...this.posts].sort((a, b) => {
                    return a[this.selectedSort]?.localeCompare(b[this.selectedSort])
                })
            },
            sortedAndSearchedPosts(){
                return this.sortedPosts.filter(post => post.title.includes(this.searchedQuery))
            }
        },
        watch:{
            // page(){
            //     this.fetchPosts()
            // }
        }
    }
</script>

<style>
.app__btns{
    display: flex;
    justify-content: space-between;
}

.page__wrapper{
    display: flex;
    margin-top: 15;
}

.page{
    border: 1px solid black;
    padding: 10px;
    margin: 2px;
    cursor: pointer;
}

.current-page{
    border: 2px solid teal;
}

.observe{
    height: 30px;
    background: gray;
}
</style>