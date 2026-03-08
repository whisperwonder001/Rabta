// Application State Management
const Store = {
    state: {
        theme: localStorage.getItem('rabta_theme') || 'light',
        language: localStorage.getItem('rabta_lang') || 'en',
        reports: JSON.parse(localStorage.getItem('rabta_reports')) || null
    },
    
    listeners: [],

    subscribe(listener) {
        this.listeners.push(listener);
    },

    notify() {
        this.listeners.forEach(listener => listener(this.state));
    },

    getTheme() { return this.state.theme; },
    
    setTheme(theme) {
        this.state.theme = theme;
        localStorage.setItem('rabta_theme', theme);
        this.notify();
    },

    getLanguage() { return this.state.language; },
    
    setLanguage(lang) {
        this.state.language = lang;
        localStorage.setItem('rabta_lang', lang);
        this.notify();
    },

    getReports() { return this.state.reports; },
    
    setReports(reports) {
        this.state.reports = reports;
        localStorage.setItem('rabta_reports', JSON.stringify(reports));
        this.notify();
    },

    addReport(report) {
        const newReports = [report, ...(this.state.reports || [])];
        this.setReports(newReports);
    }
};

window.Store = Store;
