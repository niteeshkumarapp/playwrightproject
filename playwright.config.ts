import dotenv from 'dotenv';
import { defineConfig, devices } from '@playwright/test';

module.exports = defineConfig({

    // Test folder
    testDir: './tests',

    // Test execution settings
    fullyParallel: true,
    retries:1,
    workers: 2,
    timeout: 300000, 

    // Reporter configuration
    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    // Global test configuration
    use: {
        baseURL: process.env.BASE_URL,
        headless: false,
        actionTimeout: 15000,
        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'on-first-retry',

    },

    // Browser projects
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        },
     
    ]
});
