// Simple module navigation without progress tracking
class SimpleNavigation {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        // Bind click events to module cards
        document.addEventListener('DOMContentLoaded', () => {
            const moduleCards = document.querySelectorAll('.module-card');
            moduleCards.forEach(card => {
                card.addEventListener('click', (e) => {
                    const moduleId = card.getAttribute('data-module');
                    this.handleModuleClick(moduleId);
                });
            });
        });
    }

    handleModuleClick(moduleId) {
        // Navigate to module page directly
        const modulePage = this.getModulePage(moduleId);
        if (modulePage) {
            // Check if we're currently in a module page and adjust the path accordingly
            const currentPath = window.location.pathname;
            if (currentPath.includes('/modules/')) {
                // We're in a module, so we need to go up one level
                window.location.href = '../' + modulePage;
            } else {
                // We're on the main page
                window.location.href = modulePage;
            }
        }
    }

    getModulePage(moduleId) {
        const modulePages = {
            'm0': 'modules/m0-foundations.html',
            'm1': 'modules/m1-git-basics.html',
            'm2': 'modules/m2-working-with-files.html',
            'm3': 'modules/m3-branching-merging.html',
            'm4': 'modules/m4-remote-collaboration.html',
            'm5': 'modules/m5-advanced-features.html',
            'mastery': 'mastery-project.html'
        };
        return modulePages[moduleId];
    }

    // Navigation helper for module pages
    static navigateToModule(moduleId) {
        const navigation = new SimpleNavigation();
        const modulePage = navigation.getModulePage(moduleId);
        if (modulePage) {
            // Check if we're currently in a module page and adjust the path accordingly
            const currentPath = window.location.pathname;
            if (currentPath.includes('/modules/')) {
                // We're in a module, so we need to go up one level
                window.location.href = '../' + modulePage;
            } else {
                // We're on the main page
                window.location.href = modulePage;
            }
        }
    }

    // Navigation helper for next module
    static navigateToNextModule(currentModuleId) {
        const moduleOrder = ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'mastery'];
        const currentIndex = moduleOrder.indexOf(currentModuleId);
        const nextModuleId = moduleOrder[currentIndex + 1];
        
        if (nextModuleId) {
            this.navigateToModule(nextModuleId);
        } else {
            // Navigate back to main page
            window.location.href = 'index.html';
        }
    }

    // Navigation helper for previous module
    static navigateToPreviousModule(currentModuleId) {
        const moduleOrder = ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'mastery'];
        const currentIndex = moduleOrder.indexOf(currentModuleId);
        const previousModuleId = moduleOrder[currentIndex - 1];
        
        if (previousModuleId) {
            this.navigateToModule(previousModuleId);
        } else {
            // Navigate back to main page
            window.location.href = 'index.html';
        }
    }
}

// Initialize simple navigation
const simpleNavigation = new SimpleNavigation();

// Export for use in other modules
window.SimpleNavigation = SimpleNavigation;
