<template>
    <form @submit.prevent class="form">
        <header>Add post</header>
        <my-input v-model="posts.title" type="text" placeholder="name" />
        <my-input v-focus v-model="posts.body" type="text" placeholder="body" />
        <my-button @click="createPost">Save</my-button>
    </form>
</template>

<script>


export default{
    data(){
        return{
            posts:{
                title:'',
                body:''
            }
        }
    },
    methods:{
        createPost(e){
            this.posts.id = Date.now()
            this.$emit('create', this.posts)
            this.posts = {
                title:'',
                body:''
            }
        }
    }
}
</script>

<style>



form{
    display: flex;
    flex-direction: column;
}
</style>