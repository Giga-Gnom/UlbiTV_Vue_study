<template>
    <select :value="modelValue" @change="changeOptions">
        <option disabled value="">select from list</option>
        <option :value="option.value" :key="option.value"  v-for="option in options">{{ option.name }}</option>
    </select>
</template>

<script>
export default{
    name: 'my-select',
    props:{
        modelValue: {
            type: String
        },
        options:{
            type:Array,
            default: ()=>[]
        }
    },
    methods:{
        changeOptions(event){
            this.$emit('update:modelValue', event.target.value)
        }
    }
}
</script>

<style>
</style>