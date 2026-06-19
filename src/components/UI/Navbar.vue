<template>
    <nav class="navbar">
        <div>VUE-3</div>
        <div class="navbar__btns">
            <my-button style="margin-right: 30px;" @click="$router.push('/posts')">Posts</my-button>
            <my-button style="margin-right: 30px;" @click="$router.push('/')">Main</my-button>
            <my-button style="margin-right: 30px;" @click="$router.push('/store')">Store</my-button>
        </div>
    </nav>
</template>

<script></script>

<style>
.navbar{
    height: 50px;
    background-color: rgb(0, 69, 54);
    box-shadow: 2px 2px 4px teal;
    display: flex;
    align-items: center;
}

.navbar__btns{
    margin-left: auto;
}


</style>