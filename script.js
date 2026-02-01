// Student data: Each student has 5 semesters with subjects and marks (out of 100).
// Grades are calculated: A (90-100), B (80-89), C (70-79), D (60-69), F (<60).
// Overall status: PASS if average mark >= 50 and no F grades; else FAIL.
const students = [
    {
        name: "Ahmad",
        semesters: [
            { subjects: { Physics: 85, Mathematics: 90, English: 88, ComputerScience: 92, Chemistry: 87 } },
            { subjects: { Physics: 78, Mathematics: 85, English: 82, ComputerScience: 89, Chemistry: 80 } },
            { subjects: { Physics: 92, Mathematics: 88, English: 90, ComputerScience: 95, Chemistry: 91 } },
            { subjects: { Physics: 80, Mathematics: 87, English: 85, ComputerScience: 90, Chemistry: 83 } },
            { subjects: { Physics: 88, Mathematics: 92, English: 89, ComputerScience: 94, Chemistry: 86 } }
        ],
        status: "PASS"
    },
    {
        name: "Sahil",
        semesters: [
            { subjects: { Physics: 45, Mathematics: 50, English: 48, ComputerScience: 52, Chemistry: 47 } },
            { subjects: { Physics: 40, Mathematics: 55, English: 42, ComputerScience: 58, Chemistry: 44 } },
            { subjects: { Physics: 50, Mathematics: 48, English: 46, ComputerScience: 54, Chemistry: 49 } },
            { subjects: { Physics: 38, Mathematics: 52, English: 40, ComputerScience: 56, Chemistry: 41 } },
            { subjects: { Physics: 42, Mathematics: 49, English: 44, ComputerScience: 53, Chemistry: 43 } }
        ],
        status: "FAIL"
    },
    {
        name: "Kamran",
        semesters: [
            { subjects: { Physics: 88, Mathematics: 85, English: 90, ComputerScience: 87, Chemistry: 89 } },
            { subjects: { Physics: 82, Mathematics: 88, English: 85, ComputerScience: 90, Chemistry: 84 } },
            { subjects: { Physics: 90, Mathematics: 92, English: 88, ComputerScience: 95, Chemistry: 91 } },
            { subjects: { Physics: 86, Mathematics: 89, English: 87, ComputerScience: 93, Chemistry: 88 } },
            { subjects: { Physics: 84, Mathematics: 91, English: 89, ComputerScience: 96, Chemistry: 85 } }
        ],
        status: "PASS"
    },
    {
        name: "Ali",
        semesters: [
            { subjects: { Physics: 55, Mathematics: 60, English: 58, ComputerScience: 62, Chemistry: 57 } },
            { subjects: { Physics: 48, Mathematics: 65, English: 52, ComputerScience: 68, Chemistry: 50 } },
            { subjects: { Physics: 62, Mathematics: 58, English: 60, ComputerScience: 64, Chemistry: 59 } },
            { subjects: { Physics: 46, Mathematics: 63, English: 48, ComputerScience: 70, Chemistry: 47 } },
            { subjects: { Physics: 50, Mathematics: 59, English: 54, ComputerScience: 66, Chemistry: 51 } }
        ],
        status: "FAIL"
    },
    {
        name: "Usman",
        semesters: [
            { subjects: { Physics: 92, Mathematics: 95, English: 93, ComputerScience: 98, Chemistry: 94 } },
            { subjects: { Physics: 89, Mathematics: 96, English: 91, ComputerScience: 99, Chemistry: 90 } },
            { subjects: { Physics: 95, Mathematics: 97, English: 94, ComputerScience: 100, Chemistry: 96 } },
            { subjects: { Physics: 90, Mathematics: 98, English: 92, ComputerScience: 97, Chemistry: 93 } },
            { subjects: { Physics: 93, Mathematics: 99, English: 95, ComputerScience: 100, Chemistry: 97 } }
        ],
        status: "PASS"
    },
    {
        name: "Hassan",
        semesters: [
            { subjects: { Physics: 35, Mathematics: 40, English: 38, ComputerScience: 42, Chemistry: 37 } },
            { subjects: { Physics: 28, Mathematics: 45, English: 32, ComputerScience: 48, Chemistry: 30 } },
            { subjects: { Physics: 40, Mathematics: 38, English: 36, ComputerScience: 44, Chemistry: 39 } },
            { subjects: { Physics: 26, Mathematics: 42, English: 28, ComputerScience: 50, Chemistry: 27 } },
            { subjects: { Physics: 30, Mathematics: 39, English: 34, ComputerScience: 46, Chemistry: 31 } }
        ],
        status: "FAIL"
    },
    // New students added below
    {
        name: "Omar",
        semesters: [
            { subjects: { Physics: 91, Mathematics: 94, English: 89, ComputerScience: 96, Chemistry: 92 } },
            { subjects: { Physics: 87, Mathematics: 93, English: 91, ComputerScience: 98, Chemistry: 88 } },
            { subjects: { Physics: 95, Mathematics: 96, English: 93, ComputerScience: 99, Chemistry: 94 } },
            { subjects: { Physics: 89, Mathematics: 97, English: 90, ComputerScience: 95, Chemistry: 91 } },
            { subjects: { Physics: 92, Mathematics: 98, English: 94, ComputerScience: 100, Chemistry: 93 } }
        ],
        status: "PASS"
    },
    {
        name: "Imran",
        semesters: [
            { subjects: { Physics: 25, Mathematics: 30, English: 28, ComputerScience: 32, Chemistry: 27 } },
            { subjects: { Physics: 18, Mathematics: 35, English: 22, ComputerScience: 38, Chemistry: 20 } },
            { subjects: { Physics: 30, Mathematics: 28, English: 26, ComputerScience: 34, Chemistry: 29 } },
            { subjects: { Physics: 16, Mathematics: 32, English: 18, ComputerScience: 40, Chemistry: 17 } },
            { subjects: { Physics: 20, Mathematics: 29, English: 24, ComputerScience: 36, Chemistry: 21 } }
        ],
        status: "FAIL"
    },
      {
        name: "Zaid",
        semesters: [
            { subjects: { Physics: 25, Mathematics: 30, English: 28, ComputerScience: 32, Chemistry: 27 } },
            { subjects: { Physics: 18, Mathematics: 35, English: 22, ComputerScience: 38, Chemistry: 20 } },
            { subjects: { Physics: 30, Mathematics: 28, English: 26, ComputerScience: 34, Chemistry: 29 } },
            { subjects: { Physics: 16, Mathematics: 32, English: 18, ComputerScience: 40, Chemistry: 17 } },
            { subjects: { Physics: 20, Mathematics: 29, English: 24, ComputerScience: 36, Chemistry: 21 } }
        ],
        status: "FAIL"
    },
      {
        name: "Sameer",
        semesters: [
            { subjects: { Physics: 75, Mathematics: 70, English: 88, ComputerScience: 92, Chemistry: 77 } },
            { subjects: { Physics: 88, Mathematics: 65, English: 92, ComputerScience: 68, Chemistry: 70 } },
            { subjects: { Physics: 80, Mathematics: 68, English: 96, ComputerScience: 64, Chemistry: 79 } },
            { subjects: { Physics: 86, Mathematics: 62, English: 98, ComputerScience: 60, Chemistry: 77 } },
            { subjects: { Physics: 80, Mathematics: 69, English: 94, ComputerScience: 66, Chemistry: 71 } }
        ],
        status: "PASS"
    },
    {
        name: "Faisal",
        semesters: [
            { subjects: { Physics: 83, Mathematics: 86, English: 85, ComputerScience: 88, Chemistry: 84 } },
            { subjects: { Physics: 79, Mathematics: 87, English: 82, ComputerScience: 90, Chemistry: 81 } },
            { subjects: { Physics: 86, Mathematics: 89, English: 87, ComputerScience: 92, Chemistry: 85 } },
            { subjects: { Physics: 81, Mathematics: 88, English: 84, ComputerScience: 91, Chemistry: 82 } },
            { subjects: { Physics: 84, Mathematics: 90, English: 86, ComputerScience: 93, Chemistry: 83 } }
        ],
        status: "PASS"
    },
    {
        name: "Zain",
        semesters: [
            { subjects: { Physics: 52, Mathematics: 55, English: 50, ComputerScience: 58, Chemistry: 51 } },
            { subjects: { Physics: 45, Mathematics: 60, English: 48, ComputerScience: 64, Chemistry: 47 } },
            { subjects: { Physics: 58, Mathematics: 54, English: 52, ComputerScience: 60, Chemistry: 53 } },
            { subjects: { Physics: 42, Mathematics: 57, English: 44, ComputerScience: 66, Chemistry: 43 } },
            { subjects: { Physics: 46, Mathematics: 53, English: 50, ComputerScience: 62, Chemistry: 45 } }
        ],
        status: "FAIL"
    }
];


function getGrade(mark) {
    if (mark >= 90) return 'A';
    if (mark >= 80) return 'B';
    if (mark >= 70) return 'C';
    if (mark >= 60) return 'D';
    return 'F';
}

function renderStudents() {
    const container = document.getElementById('students-container');
    container.innerHTML = '';
    students.forEach(student => {
        const card = document.createElement('div');
        card.className = 'student-card';
        card.innerHTML = `
            <div class="student-name">${student.name}</div>
            <button class="view-result-btn" data-name="${student.name}">View Result</button>
        `;
        container.appendChild(card);
    });
}

function showResult(student) {
    const modal = document.getElementById('result-modal');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    
    title.textContent = `${student.name}'s Results`;
    body.innerHTML = '';
    
    student.semesters.forEach((sem, index) => {
        const semDiv = document.createElement('div');
        semDiv.className = 'semester';
        semDiv.innerHTML = `<h3>Semester ${index + 1}</h3><div class="subjects"></div>`;
        const subjectsDiv = semDiv.querySelector('.subjects');
        
        Object.entries(sem.subjects).forEach(([subject, mark]) => {
            const subDiv = document.createElement('div');
            subDiv.className = 'subject';
            subDiv.textContent = `${subject}: ${mark}/100 (${getGrade(mark)})`;
            subjectsDiv.appendChild(subDiv);
        });
        
        body.appendChild(semDiv);
    });
    
    const statusDiv = document.createElement('div');
    statusDiv.className = 'status';
    statusDiv.innerHTML = `${student.status === 'PASS' ? '🎉 PASS' : '😢 FAIL'}`;
    body.appendChild(statusDiv);
    
    modal.style.display = 'block';
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    renderStudents();
    
    // Handle View Result button clicks
    document.getElementById('students-container').addEventListener('click', (e) => {
        if (e.target.classList.contains('view-result-btn')) {
            const name = e.target.getAttribute('data-name');
            const student = students.find(s => s.name.toLowerCase() === name.toLowerCase());
            if (student) showResult(student);
        }
    });
    
  
    document.getElementById('search-btn').addEventListener('click', () => {
        const query = document.getElementById('search-input').value.trim().toLowerCase();
        const errorMsg = document.getElementById('error-message');
        errorMsg.textContent = '';
        
        const student = students.find(s => s.name.toLowerCase() === query);
        if (student) {
            showResult(student);
        } else {
            errorMsg.textContent = 'Student not found';
        }
    });
    

    document.getElementById('close-modal').addEventListener('click', () => {
        document.getElementById('result-modal').style.display = 'none';
    });
    
  
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('result-modal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});