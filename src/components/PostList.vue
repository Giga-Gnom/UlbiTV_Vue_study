<template>
<div v-if="posts.length > 0">
    <h3>users array</h3>
    <TransitionGroup name="post-list">
        <PostItem v-for="post in posts" :post="post" :key="post.id" @remove="$emit('remove', post)"/>
    </TransitionGroup>
</div>
<h2 v-else style="color: red">
    Список пользователей пустой
</h2>
</template>

<script>
import PostItem from '@/components/PostItem.vue';

export default {
    components:{
        PostItem
    },
    props:{
        posts: {
            type: Array,
            required: true,
        }
    }
}
</script>

<style>
.post-list-enter-active,
.post-list-leave-active {
  transition: all 0.5s ease;
}
.post-list-enter-from,
.post-list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

.post-list-move{
    transition: transform 1s ease;
}
</style>