// Dummy placeholder data matching final prompt
const dummyReports = [];

// Base generated image assets
const assets = {
    man: ['assets/missing_man_1_1772475340890.png', 'assets/missing_man_2_1772476327710.png'],
    woman: ['assets/missing_woman_1_1772475364311.png', 'assets/missing_woman_2_1772476380187.png'],
    child: ['assets/missing_child_1_1772475431463.png', 'assets/missing_child_2_1772476450031.png'],
    elder: ['assets/missing_elderly_1_1772475480655.png'],
    wallet: ['assets/lost_wallet_1_1772475520709.png'],
    phone: ['assets/lost_phone_1_1772475549491.png'],
    bag: ['assets/lost_bag_1_1772476464206.png']
};

// Base arrays for generating data
const maleNames = ["Ali", "Omar", "Hassan", "Usman", "Bilal", "Hamza", "Imran", "Tariq"];
const femaleNames = ["Ayesha", "Fatima", "Zainab", "Khadija", "Maryam", "Hafsa", "Sana"];
const lastNames = ["Khan", "Ahmed", "Ali", "Syed", "Hussain", "Shah", "Iqbal", "Malik", "Rehman", "Chaudhry", "Ansari"];
const itemAdjectives = ["Black", "Blue", "Small", "Leather", "Silver", "Canvas", "Red", "Old"];
const itemNouns = ["Wallet", "Backpack", "Laptop Bag", "Mobile Phone", "Keys", "ID Card", "Watch", "Handbag", "Spectacles"];
const itemCategories = ["Valuables", "Bags", "Electronics", "Keys", "Documents", "Jewelry"];
const provinces = ["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Islamabad", "Azad Kashmir"];
const citiesByProvince = {
    "Punjab": [{ name: "Lahore", lat: 31.5204, lng: 74.3587 }, { name: "Rawalpindi", lat: 33.5973, lng: 73.0479 }, { name: "Multan", lat: 30.1978, lng: 71.4697 }, { name: "Faisalabad", lat: 31.4187, lng: 73.0791 }],
    "Sindh": [{ name: "Karachi", lat: 24.8607, lng: 67.0011 }, { name: "Hyderabad", lat: 25.3960, lng: 68.3578 }, { name: "Sukkur", lat: 27.7052, lng: 68.8574 }],
    "Khyber Pakhtunkhwa": [{ name: "Peshawar", lat: 34.0151, lng: 71.5249 }, { name: "Abbottabad", lat: 34.1463, lng: 73.2117 }, { name: "Swat", lat: 35.2227, lng: 72.4258 }],
    "Balochistan": [{ name: "Quetta", lat: 30.1798, lng: 66.9750 }, { name: "Gwadar", lat: 25.1216, lng: 62.3254 }],
    "Islamabad": [{ name: "Islamabad", lat: 33.6844, lng: 73.0479 }],
    "Azad Kashmir": [{ name: "Muzaffarabad", lat: 34.3700, lng: 73.4710 }, { name: "Mirpur", lat: 33.1424, lng: 73.7478 }]
};
const statuses = ["Missing", "Found", "Closed", "Pending"];

// Helper function to pick a random element
function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// Explicitly add your original 3 important ones first, with fixed dates
dummyReports.push({
    id: "R-001",
    type: "person",
    name: "Ali Khan",
    age: 12,
    gender: "Male",
    location: { city: "Lahore", province: "Punjab", lat: 31.5204, lng: 74.3587 },
    dateReported: "2026-02-26",
    status: "Missing",
    urgency: "Child",
    description: "Last seen near Gulberg, Lahore. Wearing blue shirt and jeans.",
    imageUrl: assets.child[0],
    contactName: "Parent/Guardian",
    contactPhone: "0300-0000000"
});
dummyReports.push({
    id: "R-002",
    type: "item",
    itemName: "Black Leather Wallet",
    category: "Valuables",
    location: { city: "Karachi", province: "Sindh", lat: 24.8607, lng: 67.0011 },
    dateReported: "2026-02-25",
    status: "Missing",
    urgency: "Normal",
    description: "Contains CNIC and debit cards. Lost near Clifton.",
    imageUrl: assets.wallet[0],
    contactName: "Owner",
    contactPhone: "0333-0000000"
});
dummyReports.push({
    id: "R-003",
    type: "person",
    name: "Fatima Bibi",
    age: 75,
    gender: "Female",
    location: { city: "Islamabad", province: "Islamabad", lat: 33.6844, lng: 73.0479 },
    dateReported: "2026-02-20",
    status: "Found",
    urgency: "Elderly",
    description: "Suffers from mild dementia. Found wandering near F-8 Markaz.",
    imageUrl: assets.elder[0],
    contactName: "Police 15",
    contactPhone: "15"
});

// Deterministic Counters for 100% unique images
let count = {
    man: 10,
    woman: 10,
    child: 0,
    elder: 0,
    item: 10
};

function getImageUrl(type, gender, urgency) {
    if (type === 'item') {
        const url = `https://loremflickr.com/200/200/lost,item?lock=${count.item++}`;
        return url;
    }
    if (urgency === 'Child') return assets.child[count.child++ % assets.child.length];
    if (urgency === 'Elderly') return assets.elder[count.elder++ % assets.elder.length];

    if (gender === 'Male') return `https://randomuser.me/api/portraits/men/${count.man++}.jpg`;
    return `https://randomuser.me/api/portraits/women/${count.woman++}.jpg`;
}

// 47 deterministic items spread across the 4 statuses
const distributions = [
    { target: 12, status: 'Pending' },
    { target: 15, status: 'Found' },
    { target: 10, status: 'Closed' },
    { target: 10, status: 'Missing' } // totals 47 + 3 initial = 50
];

let globalId = 4;
let i = 0; // overall sequential index for varied data selection

distributions.forEach(dist => {
    for (let j = 0; j < dist.target; j++) {
        const isPerson = (i % 3 !== 0); // 2/3 people, 1/3 items
        const prov = provinces[i % provinces.length];
        const cityObj = citiesByProvince[prov][i % citiesByProvince[prov].length];

        // Add random scatter so pins don't overlap perfectly
        const jitterLat = (Math.random() - 0.5) * 0.1;
        const jitterLng = (Math.random() - 0.5) * 0.1;

        const day = (i % 28) + 1;
        const month = (i % 2) + 1;
        const dateStr = `2026-0${month}-${day.toString().padStart(2, '0')}`;
        const reportId = `R-${globalId.toString().padStart(3, '0')}`;

        if (isPerson) {
            const isMale = (i % 2 === 0);
            const _gender = isMale ? "Male" : "Female";
            const _name = `${isMale ? maleNames[i % maleNames.length] : femaleNames[i % femaleNames.length]} ${lastNames[i % lastNames.length]}`;

            // Distributed sequential ages to avoid random bounds errors
            const ageOptions = [8, 25, 34, 45, 72, 19, 56, 11, 29, 68];
            const _age = ageOptions[i % ageOptions.length];
            const _urgency = _age < 15 ? "Child" : (_age > 65 ? "Elderly" : "Normal");

            dummyReports.push({
                id: reportId,
                type: "person",
                name: _name,
                age: _age,
                gender: _gender,
                location: { city: cityObj.name, province: prov, lat: cityObj.lat + jitterLat, lng: cityObj.lng + jitterLng },
                dateReported: dateStr,
                status: dist.status,
                urgency: _urgency,
                description: `Person missing in ${cityObj.name} area.`,
                imageUrl: getImageUrl('person', _gender, _urgency),
                contactName: "Family",
                contactPhone: `0300-${1000000 + globalId * 1234}`
            });
        } else {
            const _cat = itemCategories[i % itemCategories.length];
            const _itemName = `${itemAdjectives[i % itemAdjectives.length]} ${itemNouns[i % itemNouns.length]}`;

            dummyReports.push({
                id: reportId,
                type: "item",
                itemName: _itemName,
                category: _cat,
                location: { city: cityObj.name, province: prov, lat: cityObj.lat + jitterLat, lng: cityObj.lng + jitterLng },
                dateReported: dateStr,
                status: dist.status,
                urgency: "Normal",
                description: `Lost item in ${cityObj.name}.`,
                imageUrl: getImageUrl('item'),
                contactName: "Owner",
                contactPhone: `0333-${1000000 + globalId * 4321}`
            });
        }

        globalId++;
        i++;
    }
});

console.log(JSON.stringify(dummyReports, null, 2));
