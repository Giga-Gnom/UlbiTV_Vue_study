<template>
    <button>
        <slot></slot>
    </button>
</template>

<script>
export default {
    name: 'my-button'
}
</script>

<style>
button{
    width: 80px;
    min-height: 10px;
    padding: 3px;
    background-color: transparent;
    border: 2px solid green;
    color: green;
}
</style>