import DefaultTheme from 'vitepress/theme'
import {h} from 'vue'
import type {Theme} from 'vitepress'
import ReadingTime from './components/ReadingTime.vue'
import ModuleHeader from './components/ModuleHeader.vue'
import HomeModuleGrid from './components/HomeModuleGrid.vue'
import SectionTitle from './components/SectionTitle.vue'
import './custom.css'

export default {
    extends: DefaultTheme,
    Layout: () => {
        return h(DefaultTheme.Layout, null, {
            'doc-before': () => h(ReadingTime)
        })
    },
    enhanceApp({app}) {
        DefaultTheme.enhanceApp?.({app})
        app.component('ModuleHeader', ModuleHeader)
        app.component('HomeModuleGrid', HomeModuleGrid)
        app.component('SectionTitle', SectionTitle)
    }
} satisfies Theme
