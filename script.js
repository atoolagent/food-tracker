// Data storage
let healthData = JSON.parse(localStorage.getItem('healthData')) || {
    food: [],
    insulin: [],
    activity: [],
    glucose: []
};

// Tab functionality
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        // Update active tab
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// Food form
document.getElementById('food-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const food = {
        id: Date.now(),
        name: document.getElementById('meal-name').value,
        calories: parseFloat(document.getElementById('calories').value) || 0,
        carbs: parseFloat(document.getElementById('carbs').value) || 0,
        protein: parseFloat(document.getElementById('protein').value) || 0,
        fat: parseFloat(document.getElementById('fat').value) || 0,
        time: document.getElementById('meal-time').value,
        timestamp: new Date().toISOString()
    };
    
    healthData.food.push(food);
    saveData();
    displayFood();
    e.target.reset();
    updateSummary();
});

// Insulin form
document.getElementById('insulin-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const insulin = {
        id: Date.now(),
        type: document.getElementById('insulin-type').value,
        dose: parseFloat(document.getElementById('insulin-dose').value),
        time: document.getElementById('insulin-time').value,
        timestamp: new Date().toISOString()
    };
    
    healthData.insulin.push(insulin);
    saveData();
    displayInsulin();
    e.target.reset();
});

// Activity form
document.getElementById('activity-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const activity = {
        id: Date.now(),
        name: document.getElementById('activity-name').value,
        duration: parseInt(document.getElementById('duration').value),
        intensity: document.getElementById('intensity').value,
        time: document.getElementById('activity-time').value,
        timestamp: new Date().toISOString()
    };
    
    healthData.activity.push(activity);
    saveData();
    displayActivity();
    e.target.reset();
});

// Glucose form
document.getElementById('glucose-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const glucose = {
        id: Date.now(),
        value: parseInt(document.getElementById('glucose-value').value),
        type: document.getElementById('glucose-type').value,
        time: document.getElementById('glucose-time').value,
        timestamp: new Date().toISOString()
    };
    
    healthData.glucose.push(glucose);
    saveData();
    displayGlucose();
    e.target.reset();
});

// Display functions
function displayFood() {
    const container = document.getElementById('food-list');
    const today = new Date().toDateString();
    const todayFood = healthData.food.filter(item => 
        new Date(item.timestamp).toDateString() === today
    );
    
    container.innerHTML = todayFood.map(item => `
        <div class="entry-item">
            <h4>${item.name}</h4>
            <p>Calories: ${item.calories} | Carbs: ${item.carbs}g | Protein: ${item.protein}g | Fat: ${item.fat}g</p>
            <div class="entry-time">${item.time}</div>
        </div>
    `).join('');
}

function displayInsulin() {
    const container = document.getElementById('insulin-list');
    const today = new Date().toDateString();
    const todayInsulin = healthData.insulin.filter(item => 
        new Date(item.timestamp).toDateString() === today
    );
    
    container.innerHTML = todayInsulin.map(item => `
        <div class="entry-item">
            <h4>${item.type.charAt(0).toUpperCase() + item.type.slice(1)} Insulin</h4>
            <p>Dose: ${item.dose} units</p>
            <div class="entry-time">${item.time}</div>
        </div>
    `).join('');
}

function displayActivity() {
    const container = document.getElementById('activity-list');
    const today = new Date().toDateString();
    const todayActivity = healthData.activity.filter(item => 
        new Date(item.timestamp).toDateString() === today
    );
    
    container.innerHTML = todayActivity.map(item => `
        <div class="entry-item">
            <h4>${item.name}</h4>
            <p>Duration: ${item.duration} min | Intensity: ${item.intensity}</p>
            <div class="entry-time">${item.time}</div>
        </div>
    `).join('');
}

function displayGlucose() {
    const container = document.getElementById('glucose-list');
    const today = new Date().toDateString();
    const todayGlucose = healthData.glucose.filter(item => 
        new Date(item.timestamp).toDateString() === today
    );
    
    container.innerHTML = todayGlucose.map(item => `
        <div class="entry-item">
            <h4>${item.value} mg/dL</h4>
            <p>Type: ${item.type.replace('-', ' ')}</p>
            <div class="entry-time">${item.time}</div>
        </div>
    `).join('');
}

function updateSummary() {
    const today = new Date().toDateString();
    const todayFood = healthData.food.filter(item => 
        new Date(item.timestamp).toDateString() === today
    );
    
    const totalCalories = todayFood.reduce((sum, item) => sum + item.calories, 0);
    const totalCarbs = todayFood.reduce((sum, item) => sum + item.carbs, 0);
    
    document.getElementById('daily-stats').innerHTML = `
        <div class="stat-item">
            <span>Total Calories:</span>
            <span>${totalCalories}</span>
        </div>
        <div class="stat-item">
            <span>Total Carbs:</span>
            <span>${totalCarbs}g</span>
        </div>
        <div class="stat-item">
            <span>Meals Today:</span>
            <span>${todayFood.length}</span>
        </div>
    `;
}

function saveData() {
    localStorage.setItem('healthData', JSON.stringify(healthData));
}

// Initialize displays
displayFood();
displayInsulin();
displayActivity();
displayGlucose();
updateSummary();