// Notebook system with Supabase integration
class Notebook {
    constructor() {
        this.supabaseUrl = 'YOUR_SUPABASE_URL'; // Replace with your Supabase URL
        this.supabaseKey = 'YOUR_SUPABASE_ANON_KEY'; // Replace with your Supabase anon key
        this.currentModule = this.getCurrentModule();
        this.init();
    }

    init() {
        this.createNotebookButton();
        this.createNotebookModal();
        this.loadNotes();
    }

    getCurrentModule() {
        const path = window.location.pathname;
        if (path.includes('m0-foundations')) return 'm0';
        if (path.includes('m1-git-basics')) return 'm1';
        if (path.includes('m2-working-with-files')) return 'm2';
        if (path.includes('m3-branching-merging')) return 'm3';
        if (path.includes('m4-remote-collaboration')) return 'm4';
        if (path.includes('m5-advanced-features')) return 'm5';
        if (path.includes('mastery-project')) return 'mastery';
        return 'general';
    }

    createNotebookButton() {
        const button = document.createElement('button');
        button.id = 'notebook-btn';
        button.className = 'fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg z-50 transition-all duration-300';
        button.innerHTML = `
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
            </svg>
        `;
        button.title = 'Open Notebook';
        button.addEventListener('click', () => this.openNotebook());
        document.body.appendChild(button);
    }

    createNotebookModal() {
        const modal = document.createElement('div');
        modal.id = 'notebook-modal';
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 hidden';
        modal.innerHTML = `
            <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] flex flex-col">
                <div class="flex justify-between items-center p-6 border-b">
                    <h2 class="text-2xl font-bold text-gray-900">📝 Learning Notebook</h2>
                    <button id="close-notebook" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                
                <div class="flex-1 p-6 overflow-y-auto">
                    <div class="mb-6">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Module:</label>
                        <select id="module-selector" class="w-full p-2 border border-gray-300 rounded-md">
                            <option value="general">General Notes</option>
                            <option value="m0">M0: Foundations</option>
                            <option value="m1">M1: Git Basics</option>
                            <option value="m2">M2: Working with Files</option>
                            <option value="m3">M3: Branching & Merging</option>
                            <option value="m4">M4: Remote Collaboration</option>
                            <option value="m5">M5: Advanced Features</option>
                            <option value="mastery">Mastery Project</option>
                        </select>
                    </div>
                    
                    <div class="mb-6">
                        <label class="block text-sm font-medium text-gray-700 mb-2">Your Notes:</label>
                        <textarea id="notes-textarea" 
                                  class="w-full h-64 p-3 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  placeholder="Write your notes, key concepts, commands, or anything you want to remember..."></textarea>
                    </div>
                    
                    <div class="flex justify-between items-center">
                        <div class="text-sm text-gray-500">
                            <span id="char-count">0</span> characters
                        </div>
                        <div class="space-x-3">
                            <button id="save-notes" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors">
                                💾 Save Notes
                            </button>
                            <button id="clear-notes" class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors">
                                🗑️ Clear
                            </button>
                        </div>
                    </div>
                    
                    <div id="save-status" class="mt-4 hidden">
                        <div class="p-3 rounded-md">
                            <span id="status-message"></span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Event listeners
        document.getElementById('close-notebook').addEventListener('click', () => this.closeNotebook());
        document.getElementById('save-notes').addEventListener('click', () => this.saveNotes());
        document.getElementById('clear-notes').addEventListener('click', () => this.clearNotes());
        document.getElementById('module-selector').addEventListener('change', (e) => this.loadNotes(e.target.value));
        document.getElementById('notes-textarea').addEventListener('input', (e) => this.updateCharCount(e.target.value));
        
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) this.closeNotebook();
        });
    }

    openNotebook() {
        const modal = document.getElementById('notebook-modal');
        modal.classList.remove('hidden');
        document.getElementById('module-selector').value = this.currentModule;
        this.loadNotes(this.currentModule);
    }

    closeNotebook() {
        const modal = document.getElementById('notebook-modal');
        modal.classList.add('hidden');
    }

    updateCharCount(text) {
        document.getElementById('char-count').textContent = text.length;
    }

    async saveNotes() {
        const module = document.getElementById('module-selector').value;
        const notes = document.getElementById('notes-textarea').value;
        const statusDiv = document.getElementById('save-status');
        const statusMessage = document.getElementById('status-message');

        if (!notes.trim()) {
            this.showStatus('Please enter some notes to save.', 'error');
            return;
        }

        try {
            // For now, save to localStorage (replace with Supabase when credentials are provided)
            const key = `notebook_${module}`;
            localStorage.setItem(key, notes);
            
            this.showStatus('✅ Notes saved successfully!', 'success');
            
            // Auto-hide success message after 3 seconds
            setTimeout(() => {
                statusDiv.classList.add('hidden');
            }, 3000);
        } catch (error) {
            this.showStatus('❌ Error saving notes. Please try again.', 'error');
            console.error('Error saving notes:', error);
        }
    }

    loadNotes(module = this.currentModule) {
        try {
            // For now, load from localStorage (replace with Supabase when credentials are provided)
            const key = `notebook_${module}`;
            const notes = localStorage.getItem(key) || '';
            
            document.getElementById('notes-textarea').value = notes;
            this.updateCharCount(notes);
        } catch (error) {
            console.error('Error loading notes:', error);
        }
    }

    clearNotes() {
        if (confirm('Are you sure you want to clear all notes for this module?')) {
            document.getElementById('notes-textarea').value = '';
            this.updateCharCount('');
            this.showStatus('Notes cleared.', 'info');
        }
    }

    showStatus(message, type) {
        const statusDiv = document.getElementById('save-status');
        const statusMessage = document.getElementById('status-message');
        
        statusDiv.className = `mt-4 p-3 rounded-md ${this.getStatusClass(type)}`;
        statusMessage.textContent = message;
        statusDiv.classList.remove('hidden');
    }

    getStatusClass(type) {
        switch (type) {
            case 'success': return 'bg-green-100 text-green-800 border border-green-200';
            case 'error': return 'bg-red-100 text-red-800 border border-red-200';
            case 'info': return 'bg-blue-100 text-blue-800 border border-blue-200';
            default: return 'bg-gray-100 text-gray-800 border border-gray-200';
        }
    }

    // Supabase integration methods (to be used when credentials are provided)
    async saveNotesToSupabase(module, notes) {
        // This method will be implemented when Supabase credentials are provided
        // For now, it uses localStorage as a fallback
        console.log('Supabase integration not configured yet. Using localStorage.');
        return this.saveNotes();
    }

    async loadNotesFromSupabase(module) {
        // This method will be implemented when Supabase credentials are provided
        // For now, it uses localStorage as a fallback
        console.log('Supabase integration not configured yet. Using localStorage.');
        return this.loadNotes(module);
    }
}

// Initialize notebook when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.notebook = new Notebook();
});
