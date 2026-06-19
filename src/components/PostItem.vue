<template>
    <div class="post">
        <div>
            <div class="block"><strong>id: </strong> {{ post.id }}</div>
            <div class="block"><strong>Name: </strong> {{ post.title }}</div>
            <div class="block"><strong>Description: </strong> {{ post.body }}</div>
        </div>
        <div class="post__dtns">
            <my-button @click="$emit('remove', post)">Удалить</my-button>
            <my-button class="post__btns__btn" @click="$router.push(`/posts/${post.id}`)">Подробнее</my-button>
        </div>
    </div>
</template>

<script>
import MyButton from '@/components/UI/MyButton.vue';

export default{
    components:{
        MyButton
    },
    props:{
        post:{
            type:Object,
            required: true,
        }
    },
    methods:{
        deletePost(){
            
        }
    }
}
</script>

<style>
.post{
    padding: 15px;
    border: 2px solid green;
    margin-top: 9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.post__btns{
    display: flex;
}
</style>