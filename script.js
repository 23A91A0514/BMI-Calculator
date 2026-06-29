// ==========================================================
// GET HTML ELEMENTS
// ==========================================================

const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const ageInput = document.getElementById("age");

const bmiValue = document.getElementById("bmiValue");
const status = document.getElementById("status");
const healthTip = document.getElementById("healthTip");

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const maleBtn = document.getElementById("maleBtn");
const femaleBtn = document.getElementById("femaleBtn");

let selectedGender = "Male";

// ==========================================================
// GENDER BUTTONS
// ==========================================================

maleBtn.addEventListener("click", () => {

    selectedGender = "Male";

    maleBtn.classList.add("active");
    femaleBtn.classList.remove("active");

});

femaleBtn.addEventListener("click", () => {

    selectedGender = "Female";

    femaleBtn.classList.add("active");
    maleBtn.classList.remove("active");

});

// ==========================================================
// BMI CALCULATION
// ==========================================================

calculateBtn.addEventListener("click", calculateBMI);

function calculateBMI() {

    const height = parseFloat(heightInput.value);
    const weight = parseFloat(weightInput.value);
    const age = parseInt(ageInput.value);

    if (
        isNaN(height) ||
        isNaN(weight) ||
        isNaN(age)
    ) {

        alert("Please fill all fields.");

        return;
    }

    if (
        height <= 0 ||
        weight <= 0 ||
        age <= 0
    ) {

        alert("Values must be greater than zero.");

        return;
    }

    const bmi = weight / ((height / 100) * (height / 100));

    animateBMI(bmi);

    updateResult(bmi);

    saveHistory(bmi);

}

// ==========================================================
// BMI ANIMATION
// ==========================================================

function animateBMI(targetBMI) {

    let current = 0;

    const timer = setInterval(() => {

        current += 0.2;

        if (current >= targetBMI) {

            current = targetBMI;

            clearInterval(timer);

        }

        bmiValue.innerText = current.toFixed(1);

    }, 20);

}

// ==========================================================
// RESULT
// ==========================================================

function updateResult(bmi) {

    let category = "";
    let tip = "";
    let color = "";

    if (bmi < 18.5) {

        category = "Underweight";

        tip = "Increase healthy calories and protein intake.";

        color = "#00b4d8";

    }

    else if (bmi < 25) {

        category = "Normal";

        tip = "Excellent! Keep maintaining your healthy lifestyle.";

        color = "#38b000";

    }

    else if (bmi < 30) {

        category = "Overweight";

        tip = "Regular exercise and a balanced diet are recommended.";

        color = "#ffb703";

    }

    else {

        category = "Obese";

        tip = "Consult a healthcare professional for guidance.";

        color = "#ef233c";

    }

    status.innerText = category;

    status.style.color = color;

    healthTip.innerText = tip;

}

// ==========================================================
// RESET
// ==========================================================

resetBtn.addEventListener("click", resetForm);

function resetForm() {

    heightInput.value = "";
    weightInput.value = "";
    ageInput.value = "";

    bmiValue.innerText = "0.0";

    status.innerText = "Normal";

    status.style.color = "#4cc9f0";

    healthTip.innerText = "Enter your details.";

}
// ==========================================================
// HISTORY + CHART
// ==========================================================

let history = JSON.parse(localStorage.getItem("bmiHistory")) || [];

const historyTable = document.getElementById("historyTable");

let bmiChart;

// ==========================================================
// SAVE HISTORY
// ==========================================================

function saveHistory(bmi){

    const today = new Date();

    const date =
        today.toLocaleDateString();

    history.unshift({

        date: date,

        bmi: bmi.toFixed(1)

    });

    if(history.length > 10){

        history.pop();

    }

    localStorage.setItem(

        "bmiHistory",

        JSON.stringify(history)

    );

    loadHistory();

}

// ==========================================================
// LOAD HISTORY
// ==========================================================

function loadHistory(){

    historyTable.innerHTML = "";

    history.forEach(item=>{

        historyTable.innerHTML += `

        <tr>

            <td>${item.date}</td>

            <td>${item.bmi}</td>

        </tr>

        `;

    });

    updateChart();

}

// ==========================================================
// BMI CHART
// ==========================================================

function updateChart(){

    const labels = history.map(item=>item.date).reverse();

    const values = history.map(item=>item.bmi).reverse();

    const ctx = document

    .getElementById("bmiChart")

    .getContext("2d");

    if(bmiChart){

        bmiChart.destroy();

    }

    bmiChart = new Chart(ctx,{

        type:"line",

        data:{

            labels:labels,

            datasets:[{

                label:"BMI",

                data:values,

                fill:true,

                tension:.4,

                borderWidth:3,

                borderColor:"#c77dff",

                backgroundColor:"rgba(199,125,255,.2)",

                pointBackgroundColor:"#ffffff",

                pointRadius:5

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{

                    labels:{

                        color:"white"

                    }

                }

            },

            scales:{

                x:{

                    ticks:{

                        color:"white"

                    },

                    grid:{

                        color:"rgba(255,255,255,.05)"

                    }

                },

                y:{

                    ticks:{

                        color:"white"

                    },

                    grid:{

                        color:"rgba(255,255,255,.05)"

                    }

                }

            }

        }

    });

}
const tipsList = document.getElementById("tipsList");

function showTips(tips){

    tipsList.innerHTML = "";

    tips.forEach(tip => {

        const li = document.createElement("li");

        li.textContent = tip;

        tipsList.appendChild(li);

    });

}

// ==========================================================
// LOAD DATA WHEN PAGE OPENS
// ==========================================================

loadHistory();