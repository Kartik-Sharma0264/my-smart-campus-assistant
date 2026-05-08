// =====================================
// SCREEN NAVIGATION
// =====================================

function showScreen(screenId){

    document.querySelectorAll('.screen')
    .forEach(screen=>{

        screen.classList.remove('active');
        screen.style.display='none';

    });

    const selectedScreen=
    document.getElementById(screenId);

    selectedScreen.classList.add('active');
    selectedScreen.style.display='block';

    if(screenId==='mapScreen'){

        setTimeout(()=>{

            map.invalidateSize();

        },300);

    }

}

// =====================================
// MAP INITIALIZATION
// =====================================

var map=L.map('map').setView(
    [31.2550,75.7050],
    16
);

// =====================================
// MAP TILE
// =====================================

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
    attribution:
    '&copy; OpenStreetMap contributors'
}
).addTo(map);

// =====================================
// BUILDINGS
// =====================================

var buildings=[

{
    name:'Fashion Block',
    coords:[31.258927,75.709437]
},

{
    name:'Main Gate',
    coords:[31.260669,75.706969]
},

{
    name:'UniHospital',
    coords:[31.258148,75.706862]
},

{
    name:'Management Block',
    coords:[31.258211,75.707999]
},

{
    name:'Girls Hostel',
    coords:[31.256528,75.705607]
},

{
    name:'School of Design',
    coords:[31.256822,75.706653]
},

{
    name:'UniMall',
    coords:[31.255932,75.705280]
},

{
    name:'Unipolis',
    coords:[31.255112,75.704459]
},

{
    name:'Block 18',
    coords:[31.255198,75.703284]
},

{
    name:'Admission Block',
    coords:[31.252709,75.703901]
},

{
    name:'Block 27',
    coords:[31.252737,75.703300]
},

{
    name:'Block 34',
    coords:[31.251796,75.704802]
},

{
    name:'SDMA',
    coords:[31.252236,75.703794]
},

{
    name:'Central Library',
    coords:[31.251842,75.703574]
},

{
    name:'Law Block',
    coords:[31.254611,75.701331]
},

{
    name:'Boys Hostel',
    coords:[31.251874,75.701487]
},

{
    name:'School Of Agriculture',
    coords:[31.248509,75.703375]
}

];

// =====================================
// MARKERS
// =====================================

buildings.forEach(building=>{

    L.marker(building.coords)
    .addTo(map)
    .bindPopup(`<b>${building.name}</b>`);

});

// =====================================
// DROPDOWNS
// =====================================

var startSelect=
document.getElementById('start');

var endSelect=
document.getElementById('end');

buildings.forEach(building=>{

    let option1=
    document.createElement('option');

    option1.value=
    building.coords[0]+','+
    building.coords[1];

    option1.text=
    building.name;

    startSelect.appendChild(option1);

    let option2=
    document.createElement('option');

    option2.value=
    building.coords[0]+','+
    building.coords[1];

    option2.text=
    building.name;

    endSelect.appendChild(option2);

});

startSelect.selectedIndex=0;
endSelect.selectedIndex=1;

// =====================================
// ROUTING
// =====================================

var routingControl;

function findRoute(){

    if(routingControl){

        map.removeControl(routingControl);

    }

    var start=
    startSelect.value.split(',');

    var end=
    endSelect.value.split(',');

    routingControl=
    L.Routing.control({

        waypoints:[

            L.latLng(start[0],start[1]),

            L.latLng(end[0],end[1])

        ],

        routeWhileDragging:false,

        show:false,

        createMarker:function(){

            return null;

        }

    }).addTo(map);

    routingControl.on(
        'routesfound',
        function(e){

        var summary=
        e.routes[0].summary;

        document.getElementById(
            'distance'
        ).innerHTML=

        'Distance: '+
        (summary.totalDistance/1000)
        .toFixed(2)+' km';

        document.getElementById(
            'time'
        ).innerHTML=

        'Time: '+
        Math.round(summary.totalTime/60)
        +' mins';

    });

}

// =====================================
// SEARCH BUILDING
// =====================================

function searchBuilding(){

    var input=
    document.getElementById(
        'searchInput'
    ).value.toLowerCase();

    buildings.forEach(building=>{

        if(
            building.name
            .toLowerCase()
            .includes(input)
        ){

            map.setView(
                building.coords,
                18
            );

        }

    });

}

// =====================================
// USER LOCATION
// =====================================

function getUserLocation(){

    map.locate({

        setView:true,
        maxZoom:17

    });

}

map.on('locationfound',function(e){

    L.circleMarker(e.latlng)
    .addTo(map)
    .bindPopup('You are here')
    .openPopup();

});

// =====================================
// GPA CONVERTER
// =====================================

function marksToGPA(total){

    if(total >= 90) return 10;
    if(total >= 80) return 9;
    if(total >= 70) return 8;
    if(total >= 60) return 7;
    if(total >= 50) return 6;
    if(total >= 40) return 5;

    return 0;

}

// =====================================
// ADVANCED CGPA CALCULATOR
// =====================================

function calculateCGPA(){

    let totalCredits = 0;

    let weightedGPA = 0;

    for(let i=1; i<=4; i++){

        let ca = parseFloat(

            document.getElementById(
                'ca'+i
            ).value

        ) || 0;

        let mid = parseFloat(

            document.getElementById(
                'mid'+i
            ).value

        ) || 0;

        let end = parseFloat(

            document.getElementById(
                'end'+i
            ).value

        ) || 0;

        let credit = parseFloat(

            document.getElementById(
                'credit'+i
            ).value

        ) || 0;

        // TOTAL MARKS

        let totalMarks =
        ca + mid + end;

        // GPA

        let gpa =
        marksToGPA(totalMarks);

        // WEIGHTED GPA

        weightedGPA +=
        gpa * credit;

        totalCredits +=
        credit;

    }

    // FINAL CGPA

    let finalCGPA = 0;

    if(totalCredits > 0){

        finalCGPA =
        weightedGPA /
        totalCredits;

    }

    document.getElementById(
        'cgpaResult'
    ).innerHTML =

    'CGPA: ' +
    finalCGPA.toFixed(2);

}

// =====================================
// ATTENDANCE CALCULATOR
// =====================================

// =====================================
// ATTENDANCE CALCULATOR
// =====================================

function calculateAttendance(){

    // TOTAL SEMESTER CLASSES

    let semesterTotal = parseFloat(

        document.getElementById(
            'semesterClasses'
        ).value

    );

    // CLASSES CONDUCTED TILL NOW

    let conducted = parseFloat(

        document.getElementById(
            'conductedClasses'
        ).value

    );

    // ATTENDED CLASSES

    let attended = parseFloat(

        document.getElementById(
            'attendedClasses'
        ).value

    );

    // =====================================
    // VALIDATION
    // =====================================

    if(
        !semesterTotal ||
        !conducted ||
        attended < 0
    ){

        alert(
            'Please enter valid values'
        );

        return;

    }

    // =====================================
    // CURRENT ATTENDANCE
    // =====================================

    let percentage =
    (attended / conducted) * 100;

    document.getElementById(
        'attendanceResult'
    ).innerHTML =

    'Attendance: ' +
    percentage.toFixed(2) + '%';

    // =====================================
    // SAFE BUNKS
    // =====================================

    let safeBunks = 0;

    for(
        let x = 0;
        x <= semesterTotal;
        x++
    ){

        let futureAttendance =

        attended /
        (conducted + x);

        if(
            futureAttendance >= 0.75
        ){

            safeBunks = x;

        }

        else{

            break;

        }

    }

    // =====================================
    // ABOVE 75%
    // =====================================

    if(percentage >= 75){

        document.getElementById(
            'attendanceMessage'
        ).innerHTML =

        `
        ✅ Safe Attendance<br><br>

        You can bunk
        <b>${safeBunks}</b>
        more classes safely.
        `;

    }

    // =====================================
    // BELOW 75%
    // =====================================

    else{

        let needed = 0;

        for(
            let x = 0;
            x <= semesterTotal;
            x++
        ){

            let futureAttendance =

            (attended + x) /
            (conducted + x);

            if(
                futureAttendance >= 0.75
            ){

                needed = x;

                break;

            }

        }

        document.getElementById(
            'attendanceMessage'
        ).innerHTML =

        `
        ⚠️ Attendance Shortage<br><br>

        Attend next
        <b>${needed}</b>
        continuous classes
        to reach 75%.
        `;

    }
    
// =====================================
// MARKS → GPA CONVERSION
// =====================================

function marksToGPA(marks){

    if(marks >= 90) return 10;
    if(marks >= 80) return 9;
    if(marks >= 70) return 8;
    if(marks >= 60) return 7;
    if(marks >= 50) return 6;
    if(marks >= 40) return 5;

    return 0;
}

// =====================================
// CGPA CALCULATOR (FIXED & WORKING)
// =====================================

function calculateCGPA(){

    let totalCredits = 0;
    let totalPoints = 0;

    for(let i = 1; i <= 4; i++){

        let marks = parseFloat(
            document.getElementById("marks" + i).value
        ) || 0;

        let credit = parseFloat(
            document.getElementById("credit" + i).value
        ) || 0;

        if(credit <= 0) continue;

        let gpa = marksToGPA(marks);

        totalPoints += gpa * credit;
        totalCredits += credit;
    }

    if(totalCredits === 0){

        document.getElementById("cgpaResult").innerHTML =
        "CGPA: Invalid Input";

        return;
    }

    let cgpa = totalPoints / totalCredits;

    document.getElementById("cgpaResult").innerHTML =
    "CGPA: " + cgpa.toFixed(2);
}

}

// =====================================
// AI PANEL
// =====================================

function toggleChat(){

    let ai=
    document.getElementById(
        'aiAssistant'
    );

    if(ai.style.display==='flex'){

        ai.style.display='none';

    }

    else{

        ai.style.display='flex';

    }

}

// =====================================
// QUICK PROMPTS
// =====================================

function quickPrompt(text){

    document.getElementById(
        'userInput'
    ).value=text;

    sendMessage();

}

// =====================================
// AI SEND MESSAGE
// =====================================

async function sendMessage(){

    let input=
    document.getElementById(
        'userInput'
    );

    let message=
    input.value.trim();

    if(!message) return;

    let chatMessages=
    document.getElementById(
        'chatMessages'
    );

    // USER MESSAGE

    chatMessages.innerHTML += `

    <div style="
        text-align:right;
        margin-bottom:15px;
    ">

        <div style="
            background:#2563eb;
            color:white;
            padding:14px;
            border-radius:18px;
            display:inline-block;
            max-width:80%;
            word-wrap:break-word;
        ">

            ${message}

        </div>

    </div>`;

    input.value='';

    // AI TYPING

    chatMessages.innerHTML += `

    <div id="typing">

        <div style="
            background:#e2e8f0;
            padding:14px;
            border-radius:18px;
            display:inline-block;
        ">

            LPU GPT is typing...

        </div>

    </div>`;

    chatMessages.scrollTop=
    chatMessages.scrollHeight;

    try{

        const prompt=`

        You are LPU GPT.

        Help LPU students with:

        - coding
        - hackathons
        - attendance
        - placements
        - hostel life
        - exams
        - projects
        - campus navigation
        - CGPA
        - student life

        Give modern concise answers.

        User:
        ${message}

        `;

        const response=
        await puter.ai.chat(prompt);

        let aiText='';

        if(typeof response==='string'){

            aiText=response;

        }

        else if(
            response?.message?.content
        ){

            aiText=
            response.message.content;

        }

        else if(response?.text){

            aiText=response.text;

        }

        else{

            aiText=
            'AI response received.';

        }

        const typing=
        document.getElementById(
            'typing'
        );

        if(typing){

            typing.remove();

        }

        // AI RESPONSE

        chatMessages.innerHTML += `

        <div style="
            margin-bottom:15px;
        ">

            <div style="
                background:white;
                padding:14px;
                border-radius:18px;
                display:inline-block;
                max-width:85%;
                box-shadow:
                0 3px 10px rgba(0,0,0,0.08);
                word-wrap:break-word;
            ">

                ${aiText}

            </div>

        </div>`;

        chatMessages.scrollTop=
        chatMessages.scrollHeight;

    }

    catch(error){

        console.log(error);

        const typing=
        document.getElementById(
            'typing'
        );

        if(typing){

            typing.remove();

        }

        chatMessages.innerHTML += `

        <div style="
            margin-bottom:15px;
        ">

            <div style="
                background:#fee2e2;
                color:#dc2626;
                padding:14px;
                border-radius:18px;
                display:inline-block;
            ">

                AI Error:
                Check internet or Live Server.

            </div>

        </div>`;

    }

}

// =====================================
// ENTER KEY SUPPORT
// =====================================

document
.getElementById('userInput')
.addEventListener(
    'keypress',
    function(e){

        if(e.key==='Enter'){

            sendMessage();

        }

    }
);

// =====================================
// ⭐ COURSE + SEMESTER DATA
// =====================================

const courseStructure = {
    "CSE": {
        "3": {
            subjects: ["Data Structures", "DBMS", "OOPs"],
            students: ["Aman", "Riya", "Karan", "Simran"]
        },
        "4": {
            subjects: ["Operating Systems", "CN", "COA"],
            students: ["Rahul", "Neha", "Aditi", "Vikram"]
        }
    },

    "ECE": {
        "3": {
            subjects: ["Digital Electronics", "Signals", "Maths"],
            students: ["Arjun", "Meera", "Sahil", "Pooja"]
        }
    }
};

// =====================================
// RESET SEMESTER WHEN COURSE CHANGES
// =====================================

function resetSemester(){

    const branch =
    document.getElementById("branchSelect").value;

    const semSelect =
    document.getElementById("semSelect");

    semSelect.innerHTML =
    `<option value="">Select Semester</option>`;

    document.getElementById("courseOutput").innerHTML = "";

    if(branch){

        semSelect.disabled = false;

        Object.keys(courseStructure[branch]).forEach(sem => {

            let opt = document.createElement("option");
            opt.value = sem;
            opt.text = "Semester " + sem;
            semSelect.appendChild(opt);

        });

    } else {

        semSelect.disabled = true;

    }
}

// =====================================
// LOAD COURSE + STUDENT DATA
// =====================================


// =====================================
// ⭐ SUBJECT → ONLINE COURSES MAPPING
// =====================================



const learningData = {

    // =====================================
    // 💻 CSE BRANCH
    // =====================================

    "CSE": {

        "1": {
            "CSE101 - Programming Fundamentals": [
                { name: "C Programming (CodeWithHarry)", url: "https://www.youtube.com/watch?v=irqbmMNs2Bo" },
                { name: "C Programming (Neso Academy)", url: "https://www.youtube.com/watch?v=KJgsSFOSQv0" },
                { name: "C Basics (GFG)", url: "https://www.geeksforgeeks.org/c-programming-language/" }
            ],
            "Mathematics I": [
                { name: "Engineering Math Playlist", url: "https://www.youtube.com/watch?v=WUvTyaaNkzM" }
            ]
        },

        "2": {
            "OOP with C++": [
                { name: "C++ OOP (CodeWithHarry)", url: "https://www.youtube.com/watch?v=ZzaPdXTrSb8" }
            ],
            "Digital Logic Design": [
                { name: "Gate Smashers DLD", url: "https://www.youtube.com/watch?v=1h2T3g3bX4A" }
            ]
        },

        "3": {
            "CSE201 - Data Structures (DSA)": [
                { name: "Abdul Bari DSA", url: "https://www.youtube.com/watch?v=0IAPZzGSbME" },
                { name: "FreeCodeCamp DSA", url: "https://www.youtube.com/watch?v=8hly31xKli0" }
            ],
            "CSE202 - DBMS": [
                { name: "Neso DBMS", url: "https://www.youtube.com/watch?v=3EJlovevfcA" }
            ]
        },

        "4": {
            "CSE301 - Operating Systems": [
                { name: "Gate Smashers OS", url: "https://www.youtube.com/watch?v=8XBtAjKwCmQ" }
            ],
            "CSE302 - Computer Networks": [
                { name: "Neso CN", url: "https://www.youtube.com/watch?v=IPvYjXCsTg8" }
            ]
        },

        "5": {
            "CSE320 - Algorithms Design & Analysis": [
                { name: "Abdul Bari Algorithms", url: "https://www.youtube.com/watch?v=0IAPZzGSbME" }
            ],
            "Web Development": [
                { name: "FreeCodeCamp Web Dev", url: "https://www.youtube.com/watch?v=nu_pCVPKzTk" }
            ],
            "Artificial Intelligence": [
                { name: "AI Basics Course", url: "https://www.youtube.com/watch?v=JMUxmLyrhSk" }
            ]
        },

        "6": {
            "Machine Learning": [
                { name: "ML Full Course", url: "https://www.youtube.com/watch?v=Gv9_4yMHFhI" }
            ],
            "Compiler Design": [
                { name: "Compiler Design (Gate Smashers)", url: "https://www.youtube.com/watch?v=5q8B8rY5p4o" }
            ]
        }
    },

    // =====================================
    // ⚡ ECE BRANCH
    // =====================================

    "ECE": {

        "1": {
            "Basic Electronics": [
                { name: "Basic Electronics (Neso)", url: "https://www.youtube.com/watch?v=7Q4cG8wV5qQ" }
            ],
            "Engineering Mathematics I": [
                { name: "Engineering Math Playlist", url: "https://www.youtube.com/watch?v=WUvTyaaNkzM" }
            ]
        },

        "2": {
            "Digital Logic Design": [
                { name: "Gate Smashers DLD", url: "https://www.youtube.com/watch?v=1h2T3g3bX4A" }
            ],
            "Circuit Theory": [
                { name: "Circuit Theory (Neso)", url: "https://www.youtube.com/watch?v=5q8B8rY5p4o" }
            ]
        },

        "3": {
            "Signals and Systems": [
                { name: "Neso Signals", url: "https://www.youtube.com/watch?v=6Y9a4V7Q3Xg" }
            ],
            "Electronic Devices": [
                { name: "Electronic Devices Course", url: "https://www.youtube.com/watch?v=3JZ_D3ELwOQ" }
            ],
            "Microprocessors": [
                { name: "Microprocessor 8085", url: "https://www.youtube.com/watch?v=Z5vZ6x6q3wE" }
            ]
        },

        "4": {
            "Analog Electronics": [
                { name: "Analog Electronics (Gate Smashers)", url: "https://www.youtube.com/watch?v=Q7e6v8K1m2A" }
            ],
            "Communication Systems": [
                { name: "Neso Communication Systems", url: "https://www.youtube.com/watch?v=IPvYjXCsTg8" }
            ],
            "Control Systems": [
                { name: "Control Systems Basics", url: "https://www.youtube.com/watch?v=4Y7zG0q1v2Q" }
            ]
        },

        "5": {
            "VLSI Design": [
                { name: "VLSI Basics", url: "https://www.youtube.com/watch?v=9QzK7m1v3LQ" }
            ],
            "Embedded Systems": [
                { name: "Embedded Systems Full Course", url: "https://www.youtube.com/watch?v=5q8B8rY5p4o" }
            ],
            "Digital Signal Processing": [
                { name: "DSP Course", url: "https://www.youtube.com/watch?v=JMUxmLyrhSk" }
            ]
        },

        "6": {
            "Wireless Communication": [
                { name: "Wireless Communication Basics", url: "https://www.youtube.com/watch?v=Q5V2x3Z8a9M" }
            ],
            "Microcontroller Applications": [
                { name: "8051 Microcontroller", url: "https://www.youtube.com/watch?v=3EJlovevfcA" }
            ]
        }
    }
};
// =====================================
// RESET SEMESTER BASED ON COURSE
// =====================================

function resetSemester(){

    const branch =
    document.getElementById("branchSelect").value;

    const semSelect =
    document.getElementById("semSelect");

    semSelect.innerHTML =
    `<option value="">Select Semester</option>`;

    document.getElementById("courseOutput").innerHTML = "";

    if(branch){

        semSelect.disabled = false;

        Object.keys(learningData[branch]).forEach(sem => {

            let opt = document.createElement("option");
            opt.value = sem;
            opt.text = "Semester " + sem;
            semSelect.appendChild(opt);

        });

    } else {

        semSelect.disabled = true;

    }
}

// =====================================
// MARKS → GPA CONVERSION
// =====================================

function marksToGPA(marks){

    if(marks >= 90) return 10;
    if(marks >= 80) return 9;
    if(marks >= 70) return 8;
    if(marks >= 60) return 7;
    if(marks >= 50) return 6;
    if(marks >= 40) return 5;

    return 0;
}

// =====================================
// CGPA CALCULATOR (FIXED + WORKING)
// =====================================

function calculateCGPA(){

    let totalCredits = 0;
    let totalPoints = 0;

    for(let i = 1; i <= 4; i++){

        let marks = parseFloat(
            document.getElementById("marks" + i).value
        );

        let credit = parseFloat(
            document.getElementById("credit" + i).value
        );

        // Skip empty inputs safely
        if(isNaN(marks) || isNaN(credit)) continue;

        if(credit <= 0) continue;

        let gpa = marksToGPA(marks);

        totalPoints += gpa * credit;
        totalCredits += credit;
    }

    let resultBox =
    document.getElementById("cgpaResult");

    if(totalCredits === 0){

        resultBox.innerHTML =
        "CGPA: Enter valid data";

        return;
    }

    let cgpa = totalPoints / totalCredits;

    resultBox.innerHTML =
    "CGPA: " + cgpa.toFixed(2);
}
// =====================================
// LOAD SUBJECTS + ONLINE COURSES
// =====================================

function loadLearningData(){

    const branch =
    document.getElementById("branchSelect").value;

    const sem =
    document.getElementById("semSelect").value;

    const output =
    document.getElementById("courseOutput");

    output.innerHTML = "";

    if(!branch || !sem) return;

    const data =
    learningData[branch][sem];

    if(!data){
        output.innerHTML =
        "<p>No learning data available</p>";
        return;
    }

    let html = "";

    Object.keys(data).forEach(subject => {

        html += `
            <div class="course-card">
                <h3>📘 ${subject}</h3>
        `;

        data[subject].forEach(course => {

            html += `
                <a href="${course.url}" target="_blank">
                    🔗 ${course.name}
                </a>
            `;

        });

        html += `</div>`;

    });

    output.innerHTML = html;
}
function saveProfile(){

    let name = document.getElementById("studentName").value;
    let course = document.getElementById("studentCourse").value;
    let sem = document.getElementById("studentSem").value;

    let profile = {
        name,
        course,
        sem
    };

    localStorage.setItem("studentProfile", JSON.stringify(profile));

    document.getElementById("profileOutput").innerHTML =
    `
    <h3>Saved Profile</h3>
    <p>Name: ${name}</p>
    <p>Course: ${course}</p>
    <p>Semester: ${sem}</p>
    `;

    updateDashboard();
} function updateDashboard(){

    let profile = JSON.parse(localStorage.getItem("studentProfile"));

    if(profile){
        document.getElementById("dashProfile").innerText =
        profile.name + " (" + profile.course + ")";
    }

    // CGPA (example placeholder if not stored)
    document.getElementById("dashCgpa").innerText =
    document.getElementById("cgpaResult")?.innerText || "--";

    document.getElementById("dashAttendance").innerText =
    document.getElementById("attendanceResult")?.innerText || "--";
}
window.onload = function(){
    showScreen('homeScreen');
    updateDashboard();
};
// =====================================
// DEFAULT SCREEN
// =====================================

showScreen('homeScreen');