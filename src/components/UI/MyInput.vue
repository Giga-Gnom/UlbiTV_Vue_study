<template>
    <input :value="modelValue" @input="updateInput" type="text" name="" id="">
</template>

<script>
export default {
    name: 'my-input',
    props: {
        modelValue: [String, Number]
    },
    methods:{
        updateInput(event){
            this.$emit('update:modelValue', event.target.value)
        }
    }
}
</script>

<style>
input{
    width: 100%;
    border: 1px solid green;
    padding: 10px 15px;
    margin: 15px 0;
}
</style>