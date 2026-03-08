const dummyReports = [
    {
        "id": "R-001",
        "type": "person",
        "name": "Ali Khan",
        "age": 12,
        "gender": "Male",
        "location": {
            "city": "Lahore",
            "province": "Punjab",
            "lat": 31.497013239014954,
            "lng": 74.34212276356234
        },
        "dateReported": "2026-02-02",
        "status": "Missing",
        "urgency": "Child",
        "description": "Last seen wearing school uniform.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Parent",
        "contactPhone": "0300-1111111"
    },
    {
        "id": "R-002",
        "type": "person",
        "name": "Bilal Ahmed",
        "age": 8,
        "gender": "Male",
        "location": {
            "city": "Hyderabad",
            "province": "Sindh",
            "lat": 25.372016143859177,
            "lng": 68.39465676796821
        },
        "dateReported": "2026-02-05",
        "status": "Pending",
        "urgency": "Child",
        "description": "Lost near the local park.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Parent",
        "contactPhone": "0300-2222222"
    },
    {
        "id": "R-003",
        "type": "person",
        "name": "Fatima Bibi",
        "age": 75,
        "gender": "Female",
        "location": {
            "city": "Peshawar",
            "province": "Khyber Pakhtunkhwa",
            "lat": 34.008041545749975,
            "lng": 71.51696919483959
        },
        "dateReported": "2026-02-08",
        "status": "Found",
        "urgency": "Elderly",
        "description": "Suffers from mild dementia.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Police 15",
        "contactPhone": "15"
    },
    {
        "id": "R-004",
        "type": "person",
        "name": "Ahmad Hassan",
        "age": 45,
        "gender": "Male",
        "location": {
            "city": "Quetta",
            "province": "Balochistan",
            "lat": 30.165792197436197,
            "lng": 66.96115422747674
        },
        "dateReported": "2026-02-11",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Person missing.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-3333333"
    },
    {
        "id": "R-005",
        "type": "person",
        "name": "Tariq Hussain",
        "age": 52,
        "gender": "Male",
        "location": {
            "city": "Islamabad",
            "province": "Islamabad",
            "lat": 33.6416477468348,
            "lng": 73.04385262089866
        },
        "dateReported": "2026-02-14",
        "status": "Closed",
        "urgency": "Normal",
        "description": "Person missing.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-4444444"
    },
    {
        "id": "R-006",
        "type": "person",
        "name": "Sana Malik",
        "age": 38,
        "gender": "Female",
        "location": {
            "city": "Muzaffarabad",
            "province": "Azad Kashmir",
            "lat": 34.347875758728435,
            "lng": 73.43802616333086
        },
        "dateReported": "2026-02-17",
        "status": "Pending",
        "urgency": "Normal",
        "description": "Person missing.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-5555555"
    },
    {
        "id": "R-007",
        "type": "person",
        "name": "Hira Shah",
        "age": 41,
        "gender": "Female",
        "location": {
            "city": "Lahore",
            "province": "Punjab",
            "lat": 31.56396437340839,
            "lng": 74.32003309421479
        },
        "dateReported": "2026-02-20",
        "status": "Found",
        "urgency": "Normal",
        "description": "Person missing.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-6666666"
    },
    {
        "id": "R-008",
        "type": "item",
        "itemName": "Black Canvas Wallet",
        "category": "Valuables",
        "location": {
            "city": "Hyderabad",
            "province": "Sindh",
            "lat": 25.43960394613562,
            "lng": 68.40498488503283
        },
        "dateReported": "2026-02-23",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Lost near university.",
        "imageUrl": "assets/avatar_wallet.svg",
        "contactName": "Owner",
        "contactPhone": "0333-1111111"
    },
    {
        "id": "R-009",
        "type": "item",
        "itemName": "Old Mobile Phone",
        "category": "Electronics",
        "location": {
            "city": "Peshawar",
            "province": "Khyber Pakhtunkhwa",
            "lat": 34.02526054811944,
            "lng": 71.57443096639464
        },
        "dateReported": "2026-02-26",
        "status": "Found",
        "urgency": "Normal",
        "description": "Found phone.",
        "imageUrl": "assets/avatar_phone.svg",
        "contactName": "Finder",
        "contactPhone": "0333-2222222"
    },
    {
        "id": "R-010",
        "type": "item",
        "itemName": "Black Leather Wallet",
        "category": "Valuables",
        "location": {
            "city": "Quetta",
            "province": "Balochistan",
            "lat": 30.144273131381127,
            "lng": 66.99808704111996
        },
        "dateReported": "2026-02-01",
        "status": "Pending",
        "urgency": "Normal",
        "description": "Wallet with ID.",
        "imageUrl": "assets/avatar_wallet.svg",
        "contactName": "Owner",
        "contactPhone": "0333-3333333"
    },
    {
        "id": "R-011",
        "type": "item",
        "itemName": "Leather Mobile Case",
        "category": "Electronics",
        "location": {
            "city": "Islamabad",
            "province": "Islamabad",
            "lat": 33.71971922420912,
            "lng": 73.0620486498194
        },
        "dateReported": "2026-02-04",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Lost phone case.",
        "imageUrl": "assets/avatar_phone.svg",
        "contactName": "Owner",
        "contactPhone": "0333-4444444"
    },
    {
        "id": "R-012",
        "type": "item",
        "itemName": "Red Wrist Watch",
        "category": "Jewelry",
        "location": {
            "city": "Muzaffarabad",
            "province": "Azad Kashmir",
            "lat": 34.339678286286,
            "lng": 73.51122238779004
        },
        "dateReported": "2026-02-07",
        "status": "Closed",
        "urgency": "Normal",
        "description": "Lost watch.",
        "imageUrl": "assets/avatar_watch.svg",
        "contactName": "Owner",
        "contactPhone": "0333-5555555"
    },
    {
        "id": "R-013",
        "type": "item",
        "itemName": "Blue Nylon Wallet",
        "category": "Valuables",
        "location": {
            "city": "Lahore",
            "province": "Punjab",
            "lat": 31.486873841606847,
            "lng": 74.38714314593904
        },
        "dateReported": "2026-02-10",
        "status": "Found",
        "urgency": "Normal",
        "description": "Blue wallet.",
        "imageUrl": "assets/avatar_wallet.svg",
        "contactName": "Owner",
        "contactPhone": "0333-6666666"
    },
    {
        "id": "R-014",
        "type": "item",
        "itemName": "Large Backpack",
        "category": "Bags",
        "location": {
            "city": "Hyderabad",
            "province": "Sindh",
            "lat": 25.432440780745296,
            "lng": 68.34475278516975
        },
        "dateReported": "2026-02-13",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Lost bag.",
        "imageUrl": "assets/avatar_bag.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7777777"
    },
    {
        "id": "R-015",
        "type": "person",
        "name": "Hassan Ahmed",
        "age": 22,
        "gender": "Male",
        "location": {
            "city": "Peshawar",
            "province": "Khyber Pakhtunkhwa",
            "lat": 34.03750569864138,
            "lng": 71.53113499640295
        },
        "dateReported": "2026-02-16",
        "status": "Pending",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-016",
        "type": "person",
        "name": "Usman Ali",
        "age": 24,
        "gender": "Male",
        "location": {
            "city": "Quetta",
            "province": "Balochistan",
            "lat": 30.150101819095948,
            "lng": 67.02174249047646
        },
        "dateReported": "2026-02-19",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-017",
        "type": "person",
        "name": "Hamza Syed",
        "age": 26,
        "gender": "Male",
        "location": {
            "city": "Islamabad",
            "province": "Islamabad",
            "lat": 33.71036271066698,
            "lng": 73.0198130045631
        },
        "dateReported": "2026-02-22",
        "status": "Found",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-018",
        "type": "person",
        "name": "Imran Hussain",
        "age": 28,
        "gender": "Male",
        "location": {
            "city": "Muzaffarabad",
            "province": "Azad Kashmir",
            "lat": 34.35685149719104,
            "lng": 73.5025709318319
        },
        "dateReported": "2026-02-25",
        "status": "Closed",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-019",
        "type": "person",
        "name": "Tariq Shah",
        "age": 30,
        "gender": "Male",
        "location": {
            "city": "Lahore",
            "province": "Punjab",
            "lat": 31.547225741406432,
            "lng": 74.32417303441379
        },
        "dateReported": "2026-02-28",
        "status": "Pending",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-020",
        "type": "person",
        "name": "Jawad Iqbal",
        "age": 32,
        "gender": "Male",
        "location": {
            "city": "Hyderabad",
            "province": "Sindh",
            "lat": 25.417889225916277,
            "lng": 68.3757224514615
        },
        "dateReported": "2026-02-03",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-021",
        "type": "person",
        "name": "Zain Malik",
        "age": 34,
        "gender": "Male",
        "location": {
            "city": "Peshawar",
            "province": "Khyber Pakhtunkhwa",
            "lat": 34.0045383721575,
            "lng": 71.55875495095222
        },
        "dateReported": "2026-02-06",
        "status": "Found",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-022",
        "type": "person",
        "name": "Farhan Rehman",
        "age": 36,
        "gender": "Male",
        "location": {
            "city": "Quetta",
            "province": "Balochistan",
            "lat": 30.141923330558104,
            "lng": 66.97295088411255
        },
        "dateReported": "2026-02-09",
        "status": "Closed",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-023",
        "type": "person",
        "name": "Kamran Chaudhry",
        "age": 38,
        "gender": "Male",
        "location": {
            "city": "Islamabad",
            "province": "Islamabad",
            "lat": 33.690471363867324,
            "lng": 73.03456804621848
        },
        "dateReported": "2026-02-12",
        "status": "Pending",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-024",
        "type": "person",
        "name": "Rizwan Ansari",
        "age": 40,
        "gender": "Male",
        "location": {
            "city": "Muzaffarabad",
            "province": "Azad Kashmir",
            "lat": 34.36988612746258,
            "lng": 73.48213464529239
        },
        "dateReported": "2026-02-15",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-025",
        "type": "person",
        "name": "Asif Qureshi",
        "age": 42,
        "gender": "Male",
        "location": {
            "city": "Lahore",
            "province": "Punjab",
            "lat": 31.483430597680996,
            "lng": 74.37590995986042
        },
        "dateReported": "2026-02-18",
        "status": "Found",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-026",
        "type": "person",
        "name": "Nabeel Mirza",
        "age": 44,
        "gender": "Male",
        "location": {
            "city": "Hyderabad",
            "province": "Sindh",
            "lat": 25.379956645229882,
            "lng": 68.40301966023026
        },
        "dateReported": "2026-02-21",
        "status": "Closed",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_male.svg",
        "contactName": "Family",
        "contactPhone": "0300-9999999"
    },
    {
        "id": "R-027",
        "type": "person",
        "name": "Fatima Ahmed",
        "age": 23,
        "gender": "Female",
        "location": {
            "city": "Peshawar",
            "province": "Khyber Pakhtunkhwa",
            "lat": 33.99337858837737,
            "lng": 71.57382800184438
        },
        "dateReported": "2026-02-24",
        "status": "Pending",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-028",
        "type": "person",
        "name": "Zainab Ali",
        "age": 25,
        "gender": "Female",
        "location": {
            "city": "Quetta",
            "province": "Balochistan",
            "lat": 30.17407138289615,
            "lng": 66.92553586425704
        },
        "dateReported": "2026-02-27",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-029",
        "type": "person",
        "name": "Khadija Syed",
        "age": 27,
        "gender": "Female",
        "location": {
            "city": "Islamabad",
            "province": "Islamabad",
            "lat": 33.64443219381165,
            "lng": 73.01320963479323
        },
        "dateReported": "2026-02-02",
        "status": "Found",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-030",
        "type": "person",
        "name": "Maryam Hussain",
        "age": 29,
        "gender": "Female",
        "location": {
            "city": "Muzaffarabad",
            "province": "Azad Kashmir",
            "lat": 34.36578891152774,
            "lng": 73.45750930000004
        },
        "dateReported": "2026-02-05",
        "status": "Closed",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-031",
        "type": "person",
        "name": "Hafsa Shah",
        "age": 31,
        "gender": "Female",
        "location": {
            "city": "Lahore",
            "province": "Punjab",
            "lat": 31.548900472042742,
            "lng": 74.40125228608089
        },
        "dateReported": "2026-02-08",
        "status": "Pending",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-032",
        "type": "person",
        "name": "Sana Iqbal",
        "age": 33,
        "gender": "Female",
        "location": {
            "city": "Hyderabad",
            "province": "Sindh",
            "lat": 25.393378580147612,
            "lng": 68.31883457853219
        },
        "dateReported": "2026-02-11",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-033",
        "type": "person",
        "name": "Sadia Malik",
        "age": 35,
        "gender": "Female",
        "location": {
            "city": "Peshawar",
            "province": "Khyber Pakhtunkhwa",
            "lat": 33.98109694462853,
            "lng": 71.5237141192098
        },
        "dateReported": "2026-02-14",
        "status": "Found",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-034",
        "type": "person",
        "name": "Nida Rehman",
        "age": 37,
        "gender": "Female",
        "location": {
            "city": "Quetta",
            "province": "Balochistan",
            "lat": 30.14588902799001,
            "lng": 67.0240174729717
        },
        "dateReported": "2026-02-17",
        "status": "Closed",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-035",
        "type": "person",
        "name": "Hira Chaudhry",
        "age": 39,
        "gender": "Female",
        "location": {
            "city": "Islamabad",
            "province": "Islamabad",
            "lat": 33.64647828273326,
            "lng": 73.01979792225126
        },
        "dateReported": "2026-02-20",
        "status": "Pending",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-036",
        "type": "person",
        "name": "Maha Ansari",
        "age": 41,
        "gender": "Female",
        "location": {
            "city": "Muzaffarabad",
            "province": "Azad Kashmir",
            "lat": 34.3550089728592,
            "lng": 73.46894432051359
        },
        "dateReported": "2026-02-23",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-037",
        "type": "person",
        "name": "Rabia Qureshi",
        "age": 43,
        "gender": "Female",
        "location": {
            "city": "Lahore",
            "province": "Punjab",
            "lat": 31.555180692782532,
            "lng": 74.32084799567461
        },
        "dateReported": "2026-02-26",
        "status": "Found",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-038",
        "type": "person",
        "name": "Amina Mirza",
        "age": 45,
        "gender": "Female",
        "location": {
            "city": "Hyderabad",
            "province": "Sindh",
            "lat": 25.379074659981367,
            "lng": 68.35906352052005
        },
        "dateReported": "2026-02-01",
        "status": "Closed",
        "urgency": "Normal",
        "description": "Missing person.",
        "imageUrl": "assets/avatar_female.svg",
        "contactName": "Family",
        "contactPhone": "0300-8888888"
    },
    {
        "id": "R-039",
        "type": "item",
        "itemName": "Smart Phone",
        "category": "Electronics",
        "location": {
            "city": "Peshawar",
            "province": "Khyber Pakhtunkhwa",
            "lat": 33.988649913422535,
            "lng": 71.55876664883131
        },
        "dateReported": "2026-02-04",
        "status": "Pending",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_phone.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    },
    {
        "id": "R-040",
        "type": "item",
        "itemName": "School Backpack",
        "category": "Bags",
        "location": {
            "city": "Quetta",
            "province": "Balochistan",
            "lat": 30.138566829806415,
            "lng": 66.94347822589592
        },
        "dateReported": "2026-02-07",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_bag.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    },
    {
        "id": "R-041",
        "type": "item",
        "itemName": "House Keys",
        "category": "Keys",
        "location": {
            "city": "Islamabad",
            "province": "Islamabad",
            "lat": 33.70829506716705,
            "lng": 73.04565280842317
        },
        "dateReported": "2026-02-10",
        "status": "Found",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_keys.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    },
    {
        "id": "R-042",
        "type": "item",
        "itemName": "Silver Watch",
        "category": "Jewelry",
        "location": {
            "city": "Muzaffarabad",
            "province": "Azad Kashmir",
            "lat": 34.34573241623086,
            "lng": 73.50561439476746
        },
        "dateReported": "2026-02-13",
        "status": "Closed",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_watch.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    },
    {
        "id": "R-043",
        "type": "item",
        "itemName": "Laptop Bag",
        "category": "Bags",
        "location": {
            "city": "Lahore",
            "province": "Punjab",
            "lat": 31.49947539397375,
            "lng": 74.35147824160842
        },
        "dateReported": "2026-02-16",
        "status": "Pending",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_bag.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    },
    {
        "id": "R-044",
        "type": "item",
        "itemName": "Brown Wallet",
        "category": "Valuables",
        "location": {
            "city": "Hyderabad",
            "province": "Sindh",
            "lat": 25.396363119272532,
            "lng": 68.36901156745888
        },
        "dateReported": "2026-02-19",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_wallet.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    },
    {
        "id": "R-045",
        "type": "item",
        "itemName": "Smart Phone",
        "category": "Electronics",
        "location": {
            "city": "Peshawar",
            "province": "Khyber Pakhtunkhwa",
            "lat": 34.032029348885736,
            "lng": 71.54623191234775
        },
        "dateReported": "2026-02-22",
        "status": "Found",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_phone.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    },
    {
        "id": "R-046",
        "type": "item",
        "itemName": "School Backpack",
        "category": "Bags",
        "location": {
            "city": "Quetta",
            "province": "Balochistan",
            "lat": 30.16321536858385,
            "lng": 66.9532093843038
        },
        "dateReported": "2026-02-25",
        "status": "Closed",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_bag.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    },
    {
        "id": "R-047",
        "type": "item",
        "itemName": "House Keys",
        "category": "Keys",
        "location": {
            "city": "Islamabad",
            "province": "Islamabad",
            "lat": 33.69962876896197,
            "lng": 73.03773689002651
        },
        "dateReported": "2026-02-28",
        "status": "Pending",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_keys.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    },
    {
        "id": "R-048",
        "type": "item",
        "itemName": "Silver Watch",
        "category": "Jewelry",
        "location": {
            "city": "Muzaffarabad",
            "province": "Azad Kashmir",
            "lat": 34.35944948501779,
            "lng": 73.4863169232508
        },
        "dateReported": "2026-02-03",
        "status": "Missing",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_watch.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    },
    {
        "id": "R-049",
        "type": "item",
        "itemName": "Laptop Bag",
        "category": "Bags",
        "location": {
            "city": "Lahore",
            "province": "Punjab",
            "lat": 31.55497907565432,
            "lng": 74.33959611756941
        },
        "dateReported": "2026-02-06",
        "status": "Found",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_bag.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    },
    {
        "id": "R-050",
        "type": "item",
        "itemName": "Brown Wallet",
        "category": "Valuables",
        "location": {
            "city": "Hyderabad",
            "province": "Sindh",
            "lat": 25.426425016325666,
            "lng": 68.3747249792425
        },
        "dateReported": "2026-02-09",
        "status": "Closed",
        "urgency": "Normal",
        "description": "Lost item.",
        "imageUrl": "assets/avatar_wallet.svg",
        "contactName": "Owner",
        "contactPhone": "0333-7654321"
    }
];

window.dummyReports = dummyReports;
