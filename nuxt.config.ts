export default defineNuxtConfig({
    srcDir: 'app/',
    compatibilityDate: '2024-12-01',
    modules: ['@pinia/nuxt', '@nuxt/image', '@nuxt/icon'],
    nitro: {
        preset: 'node-server'
    },
    css: ['@/assets/scss/reset.scss'],
    vite: {
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData: '@use "@/assets/scss/_vars.scss" as *;'
                }
            }
        }
    }
})
