import { createApp } from 'vue'
import App from './App.vue'
import components from "@/components/UI"
import directives from '@/directives/index.ts'
import router from '@/router/router.ts'
import store from '@/store/index.ts'

const app = createApp(App)

components.forEach(component => {
    if (component.name){
        app.component(component.name, component)
    }
})

directives.forEach(directive => {
    app.directive(directive.name, directive)
})

app.use(router).use(store).mount('#app')
