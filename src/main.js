import './style.css'
import { createIcons, icons } from 'lucide'

// Section cache to avoid re-fetching
const sectionCache = {}

// Load a section HTML file
async function loadSection(sectionId) {
    if (sectionCache[sectionId]) {
        return sectionCache[sectionId]
    }
    
    try {
        const response = await fetch(`/sections/${sectionId}.html`)
        if (!response.ok) {
            throw new Error(`Failed to load section: ${sectionId}`)
        }
        const html = await response.text()
        sectionCache[sectionId] = html
        return html
    } catch (error) {
        console.error(error)
        return `<div class="p-8 text-center text-red-500">Failed to load section: ${sectionId}</div>`
    }
}

// Initialize all sections
async function initSections() {
    const sections = ['home', 'intro', 'workflows', 'regulations', 'forms', 'evidence', 'legal', 'software', 'contact']
    
    for (const sectionId of sections) {
        const container = document.getElementById(sectionId)
        if (container) {
            const html = await loadSection(sectionId)
            container.innerHTML = html
        }
    }
    
    // Re-initialize icons after loading sections
    createIcons({ icons })
}

// Tab Switching Logic
window.switchTab = function(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => {
        el.classList.remove('active')
    })
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('active')
    })

    const targetTab = document.getElementById(tabId)
    if (targetTab) {
        targetTab.classList.add('active')
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const navButtons = document.querySelectorAll(`.nav-item[onclick*="'${tabId}'"]`)
    if (navButtons.length > 0) {
        navButtons[0].classList.add('active')
    }
}

// Mobile Menu Toggle
window.toggleMobileMenu = function() {
    const menu = document.getElementById('mobile-menu')
    const isOpen = !menu.classList.contains('translate-x-full')
    if (isOpen) {
        menu.classList.add('translate-x-full')
    } else {
        menu.classList.remove('translate-x-full')
    }
}

window.mobileSwitch = function(tabId) {
    switchTab(tabId)
    toggleMobileMenu()
}

// Initialize app
document.addEventListener('DOMContentLoaded', async () => {
    // Initialize Lucide icons
    createIcons({ icons })
    
    // Load all sections
    await initSections()
})
