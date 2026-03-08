window.ReportView = {
    render: function () {
        const div = document.createElement('div');
        div.className = 'container animate-fade-in';
        div.innerHTML = `
            <div class="report-form-container">
                <div class="form-title-bar">
                    <h2 style="margin: 0; font-size: 1.4rem; color: var(--text-primary);" data-i18n="form_title_missing">Report a Missing Person</h2>
                </div>
                
                <form id="report-form" style="max-width: 650px; margin: 0 auto;">
                    <!-- Type toggle -->
                    <div style="display: flex; gap: 10px; margin-bottom: 25px; justify-content: center; background: var(--bg-secondary); padding: 5px; border-radius: 8px;">
                        <label style="cursor: pointer; padding: 8px 15px; border-radius: 6px; flex: 1; text-align: center; font-weight: 500;" class="type-btn active" data-type="person" data-i18n="filter_missing_persons">Missing Person</label>
                        <label style="cursor: pointer; padding: 8px 15px; border-radius: 6px; flex: 1; text-align: center; font-weight: 500;" class="type-btn" data-type="item" data-i18n="filter_lost_items">Lost Item</label>
                        <input type="hidden" name="reportType" id="reportTypeInput" value="person">
                    </div>

                    <!-- Dynamic form container -->
                    <div id="dynamic-form-fields"></div>

                    <!-- Photo Section -->
                    <div class="form-row" style="margin-top: 20px;">
                        <div class="form-label-col"></div>
                        <div class="form-input-col" id="photo-area">
                            <!-- Injected dynamically -->
                        </div>
                    </div>

                    <hr style="border:0; border-top:1px solid var(--border-color); margin: 30px 0;">

                    <!-- Additional Details -->
                    <div class="form-row">
                        <div class="form-label-col" data-i18n="report_last_seen">Last Seen Location:</div>
                        <div class="form-input-col">
                            <input type="text" class="form-control" name="lastSeen" placeholder="e.g. Gulberg, Lahore" data-i18n="placeholder_last_seen" required>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-label-col" data-i18n="report_description">Description:</div>
                        <div class="form-input-col">
                            <textarea class="form-control" name="description" rows="3" placeholder="Wearing blue shirt and jeans. Last seen on April 10th." data-i18n="placeholder_desc" required></textarea>
                        </div>
                    </div>

                    <hr style="border:0; border-top:1px solid var(--border-color); margin: 30px 0;">

                    <div class="form-row">
                        <div class="form-label-col" data-i18n="report_emergency_contact">Emergency Contact:</div>
                        <div class="form-input-col">
                            <input type="tel" class="form-control" name="contactPhone" placeholder="0300-1234567" data-i18n="placeholder_phone" required>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-label-col" data-i18n="report_alt_contact">Alternate Contact:</div>
                        <div class="form-input-col">
                            <input type="tel" class="form-control" name="altPhone" placeholder="042-3456789" data-i18n="placeholder_alt_phone">
                        </div>
                    </div>

                    <div style="text-align: center; margin-top: 40px;">
                        <button type="submit" class="btn btn-primary" style="padding: 12px 40px; font-size: 1.1rem; background: linear-gradient(180deg, #3fa567, #1d7240); border-radius: 6px;" data-i18n="report_btn_submit">
                            Submit Report
                        </button>
                    </div>
                </form>
            </div>
        `;

        const renderPersonFields = () => {
            div.querySelector('.form-title-bar h2').setAttribute('data-i18n', 'form_title_missing');
            div.querySelector('.form-title-bar h2').innerText = window.t('form_title_missing');
            div.querySelector('#dynamic-form-fields').innerHTML = `
                <div class="form-row">
                    <div class="form-label-col" data-i18n="report_name">Name:</div>
                    <div class="form-input-col">
                        <input type="text" class="form-control" name="name" placeholder="Ali Khan" data-i18n="placeholder_name" required>
                    </div>
                </div>
                <!-- Inline grouping for age/gender/city/province as seen in image -->
                <div class="form-row" style="margin-bottom: 10px;">
                    <div class="form-label-col"></div>
                    <div class="form-input-col">
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 15px;">
                            <span style="font-weight: 500; color: var(--text-primary); opacity: 0.9; margin-right: 15px;" data-i18n="report_age">Age:</span>
                            <input type="number" class="form-control" name="age" placeholder="12" data-i18n="placeholder_age" style="width: 100px; display: inline-block;">
                        </div>
                        
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 15px;">
                            <span style="font-weight: 500; color: var(--text-primary); opacity: 0.9; margin-right: 15px;" data-i18n="report_gender">Gender:</span>
                            <select class="form-control" name="gender" style="flex: 1;">
                                <option value="Male" data-i18n="option_male">Male</option>
                                <option value="Female" data-i18n="option_female">Female</option>
                                <option value="Other" data-i18n="option_other">Other</option>
                            </select>
                        </div>

                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 15px;">
                            <span style="font-weight: 500; color: var(--text-primary); opacity: 0.9; margin-right: 15px;" data-i18n="report_city">City:</span>
                            <input type="text" class="form-control" name="city" placeholder="Enter city manually" data-i18n="placeholder_city" style="flex: 1;" required>
                        </div>

                        <div style="display: flex; align-items: center; justify-content: space-between;">
                            <span style="font-weight: 500; color: var(--text-primary); opacity: 0.9; margin-right: 15px;" data-i18n="report_province">Province:</span>
                            <select class="form-control" name="province" style="flex: 1;">
                                <option value="Punjab" data-i18n="prov_punjab">Punjab</option>
                                <option value="Sindh" data-i18n="prov_sindh">Sindh</option>
                                <option value="Khyber Pakhtunkhwa" data-i18n="prov_kp">Khyber Pakhtunkhwa</option>
                                <option value="Balochistan" data-i18n="prov_balochistan">Balochistan</option>
                                <option value="Islamabad" data-i18n="prov_islamabad">Islamabad</option>
                                <option value="Azad Kashmir" data-i18n="prov_azad">Azad Kashmir</option>
                                <option value="Gilgit Baltistan" data-i18n="prov_gb">Gilgit Baltistan</option>
                            </select>
                        </div>
                    </div>
                </div>
            `;

            div.querySelector('#photo-area').innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: flex-start;">
                    <div class="photo-upload-placeholder">
                        <i class="fa-solid fa-user"></i>
                        <div class="upload-btn-overlay">Upload Photo</div>
                        <input type="file" accept="image/*" style="position: absolute; width:100%; height:100%; opacity:0; cursor:pointer;" id="photo-input">
                    </div>
                    <button type="button" class="upload-btn-orange" onclick="document.getElementById('photo-input').click()">Upload Photo</button>
                    <div id="file-name" style="font-size: 0.8rem; margin-top: 5px; color: var(--text-secondary);"></div>
                </div>
            `;

            setTimeout(() => {
                const finput = div.querySelector('#photo-input');
                if (finput) finput.addEventListener('change', (e) => {
                    const fname = div.querySelector('#file-name');
                    if (e.target.files[0]) fname.innerText = e.target.files[0].name;
                });
                if (Store.getLanguage()) window.applyLanguage(Store.getLanguage(), false);
            }, 50);
        };

        const renderItemFields = () => {
            div.querySelector('.form-title-bar h2').setAttribute('data-i18n', 'form_title_lost');
            div.querySelector('.form-title-bar h2').innerText = window.t('form_title_lost');
            div.querySelector('#dynamic-form-fields').innerHTML = `
                <div class="form-row">
                    <div class="form-label-col" data-i18n="report_item_name">Item Name:</div>
                    <div class="form-input-col">
                        <input type="text" class="form-control" name="name" placeholder="Black Wallet" data-i18n="placeholder_item" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-label-col" data-i18n="report_category">Category:</div>
                    <div class="form-input-col">
                        <select class="form-control" name="category" id="item-category-select">
                            <option value="Valuables" data-i18n="cat_valuables">Valuables / Wallets</option>
                            <option value="Electronics" data-i18n="cat_electronics">Electronics / Phones / Laptops</option>
                            <option value="Documents" data-i18n="cat_documents">Documents / ID Cards</option>
                            <option value="Jewelry" data-i18n="cat_jewelry">Jewelry / Watches</option>
                            <option value="Bags" data-i18n="cat_bags">Bags / Luggage</option>
                            <option value="Keys" data-i18n="cat_keys">Keys</option>
                            <option value="Pets" data-i18n="cat_pets">Pets</option>
                            <option value="Vehicles" data-i18n="cat_vehicles">Vehicles / Bicycles</option>
                            <option value="Other" data-i18n="cat_other">Other</option>
                        </select>
                        <input type="text" class="form-control" name="otherCategory" id="other-category-input" placeholder="Please specify..." data-i18n="placeholder_specify" style="display: none; margin-top: 10px;">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-label-col" data-i18n="report_province">Province:</div>
                    <div class="form-input-col">
                        <select class="form-control" name="province">
                            <option value="Punjab" data-i18n="prov_punjab">Punjab</option>
                            <option value="Sindh" data-i18n="prov_sindh">Sindh</option>
                            <option value="Khyber Pakhtunkhwa" data-i18n="prov_kp">Khyber Pakhtunkhwa</option>
                            <option value="Balochistan" data-i18n="prov_balochistan">Balochistan</option>
                            <option value="Islamabad" data-i18n="prov_islamabad">Islamabad</option>
                            <option value="Azad Kashmir" data-i18n="prov_azad">Azad Kashmir</option>
                            <option value="Gilgit Baltistan" data-i18n="prov_gb">Gilgit Baltistan</option>
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-label-col" data-i18n="report_city">City:</div>
                    <div class="form-input-col">
                        <input type="text" class="form-control" name="city" placeholder="Enter city manually" data-i18n="placeholder_city" required>
                    </div>
                </div>
            `;

            div.querySelector('#photo-area').innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: flex-start;">
                    <div class="photo-upload-placeholder">
                        <i class="fa-solid fa-box"></i>
                        <div class="upload-btn-overlay">Upload Photo</div>
                        <input type="file" accept="image/*" style="position: absolute; width:100%; height:100%; opacity:0; cursor:pointer;" id="photo-input">
                    </div>
                    <button type="button" class="upload-btn-orange" onclick="document.getElementById('photo-input').click()">Upload Photo</button>
                    <div id="file-name" style="font-size: 0.8rem; margin-top: 5px; color: var(--text-secondary);"></div>
                </div>
            `;
            setTimeout(() => {
                const finput = div.querySelector('#photo-input');
                if (finput) finput.addEventListener('change', (e) => {
                    const fname = div.querySelector('#file-name');
                    if (e.target.files[0]) fname.innerText = e.target.files[0].name;
                });

                const catSelect = div.querySelector('#item-category-select');
                const otherCatInput = div.querySelector('#other-category-input');
                if (catSelect && otherCatInput) {
                    catSelect.addEventListener('change', (e) => {
                        if (e.target.value === 'Other') {
                            otherCatInput.style.display = 'block';
                            otherCatInput.required = true;
                        } else {
                            otherCatInput.style.display = 'none';
                            otherCatInput.required = false;
                        }
                    });
                }

                if (Store.getLanguage()) window.applyLanguage(Store.getLanguage(), false);
            }, 50);
        };

        // Initialize state
        renderPersonFields();

        // Handle tabs
        const typeBtns = div.querySelectorAll('.type-btn');
        typeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                typeBtns.forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'transparent';
                    b.style.color = 'var(--text-primary)';
                });
                btn.classList.add('active');
                btn.style.background = 'var(--bg-color)';
                btn.style.boxShadow = 'var(--shadow-sm)';

                div.querySelector('#reportTypeInput').value = btn.dataset.type;

                if (btn.dataset.type === 'person') renderPersonFields();
                else renderItemFields();
            });
        });

        // Set initial tab styling
        typeBtns[0].style.background = 'var(--bg-color)';
        typeBtns[0].style.boxShadow = 'var(--shadow-sm)';

        // Form Submit
        const form = div.querySelector('#report-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            const newReport = {
                id: "R-" + Math.floor(Math.random() * 1000).toString().padStart(3, '0'),
                type: data.reportType,
                name: data.reportType === 'person' ? data.name : undefined,
                itemName: data.reportType === 'item' ? data.name : undefined,
                age: data.age,
                gender: data.gender,
                category: data.category === 'Other' ? data.otherCategory : data.category,
                location: { city: data.city, province: data.province, lat: 0, lng: 0 },
                dateReported: new Date().toISOString().split('T')[0],
                status: "Missing",
                urgency: "Normal",
                description: data.description,
                imageUrl: data.reportType === 'person' ? "assets/generic_person.svg" : "assets/generic_item.svg",
                contactPhone: data.contactPhone
            };

            Store.addReport(newReport);
            alert('Report submitted successfully!');
            form.reset();
            window.location.hash = '#home';
        });

        return div;
    }
};
