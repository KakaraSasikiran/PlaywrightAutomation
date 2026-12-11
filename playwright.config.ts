import {defineConfig,devices} from '@playwright/test'

export default defineConfig({
    testDir:'./tests',
    fullyParallel:true,
    use:{
        headless:false,
        storageState:'anisha.json',
        
    },
    reporter:'html',
    projects:[
        {
            name:"chromium",
            ...devices['Desktop Chrome']
        }
    ]
})