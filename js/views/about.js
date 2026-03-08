// About Page View
window.AboutView = {
    render: function () {
        const container = document.createElement('div');
        container.className = 'container mt-4 animate-fade-in';

        container.innerHTML = `
            <div style="max-width: 800px; margin: 0 auto; padding: 20px; background: var(--card-bg); border-radius: 12px; box-shadow: 0 4px 6px var(--shadow-color);">
                <h1 style="color: var(--primary-green); text-align: center; margin-bottom: 30px; font-weight: 700;" data-i18n="about_title">About Rabta</h1>
                
                <section style="margin-bottom: 30px;">
                    <h2 style="color: var(--text-primary); margin-bottom: 15px; font-weight: 600;" data-i18n="about_vision_title">Our Vision</h2>
                    <p style="color: var(--text-secondary); line-height: 1.6; font-size: 1.1rem;" data-i18n="about_vision_desc">To create a safer and more connected Pakistan where community efforts reunite missing persons with their families and lost items with their owners.</p>
                </section>
                
                <section style="margin-bottom: 30px;">
                    <h2 style="color: var(--text-primary); margin-bottom: 15px; font-weight: 600;" data-i18n="about_purpose_title">Our Purpose</h2>
                    <p style="color: var(--text-secondary); line-height: 1.6; font-size: 1.1rem;" data-i18n="about_purpose_desc">Rabta serves as a centralized, easy-to-use digital platform. We aim to bridge the gap between those who have lost someone or something and those who might have found them. By leveraging the power of public awareness and real-time mapping, we make the search process faster and more effective.</p>
                </section>
                
                <section style="margin-bottom: 30px;">
                    <h2 style="color: var(--text-primary); margin-bottom: 15px; font-weight: 600;" data-i18n="about_how_title">How It Works</h2>
                    <ul style="color: var(--text-secondary); line-height: 1.8; font-size: 1.1rem; padding-left: 20px;">
                        <li data-i18n="about_how_1"><strong>Report:</strong> Users can quickly submit detailed reports about missing persons or lost items.</li>
                        <li data-i18n="about_how_2"><strong>Explore:</strong> The community can view active reports on an interactive map to see what is missing in their area.</li>
                        <li data-i18n="about_how_3"><strong>Connect:</strong> Finders can contact the reporters directly using the provided emergency contact information to facilitate a safe return.</li>
                    </ul>
                </section>
                
                <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid var(--border-color);">
                    <p class="stylish-tagline" data-i18n="about_tagline">"Because every connection matters."</p>
                </div>
            </div>
        `;

        return container;
    }
};
