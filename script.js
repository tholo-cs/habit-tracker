document.addEventListener("DOMContentLoaded", function () {

    // Select all checkboxes
    const checkboxes = document.querySelectorAll("input[type='checkbox']");

    checkboxes.forEach(function (checkbox) {

        const key = checkbox.dataset.key;

        // 1️⃣ Load saved state when page opens
        const savedValue = localStorage.getItem(key);
        if (savedValue === "true") {
            checkbox.checked = true;
        }

        // 2️⃣ Save state whenever checkbox is clicked
        checkbox.addEventListener("change", function () {
            localStorage.setItem(key, checkbox.checked);
            calculateJanuarySummary();
            createCharts(habits);
        });

    });

});


// ================== JANUARY SUMMARY ==================

function calculateJanuarySummary() {

    const habits = {
        sober: { name: "Stay sober (No alcohol)", total: 0, done: 0 },
        water: { name: "Drink 8 glasses of water", total: 0, done: 0 },
        meditate: { name: "Meditate before sleep", total: 0, done: 0 },
        pray: { name: "Pray times a day", total: 0, done: 0 },
        bible: { name: "Reading a Bible", total: 0, done: 0 },
        coding: { name: "Coding & Mathematics solving", total: 0, done: 0 }
    };

    // Loop through localStorage
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const value = localStorage.getItem(key);

        // Only January habits
        if (key.startsWith("jan")) {
            Object.keys(habits).forEach(habitKey => {
                if (key.includes(habitKey)) {
                    habits[habitKey].total++;
                    if (value === "true") {
                        habits[habitKey].done++;
                    }
                }
            });
        }
    }

    displaySummary(habits);
}

function displaySummary(habits) {

    const summaryDiv = document.getElementById("summary");
    summaryDiv.innerHTML = "";

    let bestHabit = "";
    let bestPercent = 0;

    Object.values(habits).forEach(habit => {
        const percent = habit.total === 0 ? 0 : Math.round((habit.done / habit.total) * 100);

        summaryDiv.innerHTML += `
            <p><strong>${habit.name}:</strong> ${habit.done}/${habit.total} days (${percent}%)</p>
        `;

        if (percent > bestPercent) {
            bestPercent = percent;
            bestHabit = habit.name;
        }
    });

    summaryDiv.innerHTML += `
        <hr>
        <h3>🏆 Best Habit So Far: ${bestHabit} (${bestPercent}%)</h3>
    `;
}

// Run summary on page load
calculateJanuarySummary();



function createCharts(habits) {
    const habitNames = [];
    const habitPercentages = [];
    let totalDone = 0;
    let totalDays = 0;

    Object.values(habits).forEach(habit => {
        habitNames.push(habit.name);
        const percent = habit.total === 0 ? 0 : Math.round((habit.done / habit.total) * 100);
        habitPercentages.push(percent);

        totalDone += habit.done;
        totalDays += habit.total;
    });

    // Bar Chart: Completion % per Habit
    const barCtx = document.getElementById('habitBarChart').getContext('2d');
    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: habitNames,
            datasets: [{
                label: 'Completion %',
                data: habitPercentages,
                backgroundColor: 'rgba(46, 204, 113, 0.7)',
                borderColor: 'rgba(46, 204, 113, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true, max: 100 }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });

    // Pie Chart: Overall Completed vs Not Completed
    const pieCtx = document.getElementById('habitPieChart').getContext('2d');
    new Chart(pieCtx, {
        type: 'pie',
        data: {
            labels: ['Completed', 'Not Completed'],
            datasets: [{
                data: [totalDone, totalDays - totalDone],
                backgroundColor: [
                    'rgba(46, 204, 113, 0.7)',
                    'rgba(231, 76, 60, 0.7)'
                ],
                borderColor: [
                    'rgba(46, 204, 113,1)',
                    'rgba(231, 76, 60,1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true
        }
    });
}

// Call charts after summary
createCharts(habits);