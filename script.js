// ==========================================
// CONFIGURATION & STATIC DATA
// ==========================================
const activityMultipliers = {
    "Sedentary (Little Exercise)": 1.2,
    "Lightly Active": 1.375,
    "Moderately Active": 1.55,
    "Very Active": 1.725,
    "Athlete": 1.9
};

const dietTemplates = {
    "Vegetarian": {
        protein: ["Paneer", "Tofu", "Lentils", "Greek Yogurt"],
        carbs: ["Oats", "Brown Rice", "Sweet Potato", "Whole Wheat Bread"],
        fats: ["Nuts", "Chia Seeds", "Olive Oil", "Almond Butter"],
        budgetMealOptions: {
            low: {
                breakfast: ["Oats with banana and nuts", "Poha with peanuts", "Masala oatmeal"],
                lunch: ["Dal khichdi", "Vegetable pulao", "Paneer wrap"],
                snack: ["Apple with peanut butter", "Roasted chana", "Yogurt cup"],
                dinner: ["Lentil soup with rice", "Aloo gobi with roti", "Vegetable curry with brown rice"]
            },
            mid: {
                breakfast: ["Greek yogurt bowl with berries", "Vegetable omelette with whole wheat toast", "Smoothie bowl with banana and seeds"],
                lunch: ["Paneer rice bowl", "Dal with brown rice", "Tofu stir-fry with quinoa"],
                snack: ["Trail mix", "Greek yogurt", "Apple with almond butter"],
                dinner: ["Paneer tikka with salad", "Tofu curry with vegetables", "Stuffed bell peppers with rice"]
            },
            high: {
                breakfast: ["Protein oats with chia and fruits", "Avocado toast with eggs", "Greek yogurt parfait with nuts"],
                lunch: ["Paneer burrito bowl", "Vegetable quinoa salad", "Tofu pesto pasta"],
                snack: ["Trail mix with dry fruits", "Cheese and fruit plate", "Smoothie with almond milk"],
                dinner: ["Mushroom risotto with salad", "Paneer steak with roasted potatoes", "Vegetable lasagna"]
            },
            premium: {
                breakfast: ["Acai bowl with granola and berries", "Eggs benedict with avocado toast", "Greek yogurt luxury bowl with honey and nuts"],
                lunch: ["Herb grilled paneer plate", "Quinoa bowl with roasted vegetables and feta", "Gourmet tofu stir-fry with sesame"],
                snack: ["Mixed nuts and cheese platter", "Protein smoothie with berries and almond butter", "Fruit bowl with premium yogurt"],
                dinner: ["Paneer tikka with saffron rice", "Tofu steak with asparagus and mashed potatoes", "Five-vegetable pesto pasta"]
            }
        }
    },
    "Non-Vegetarian": {
        protein: ["Chicken Breast", "Eggs", "Fish", "Lean Meat"],
        carbs: ["Quinoa", "Rice", "Whole Wheat Pasta", "Sweet Potato"],
        fats: ["Avocado", "Whole Eggs", "Almonds", "Olive Oil"],
        budgetMealOptions: {
            low: {
                breakfast: ["Egg scramble with toast", "Banana smoothie with milk", "Boiled eggs and fruit"],
                lunch: ["Chicken rice bowl", "Egg fried rice with veggies", "Tuna wrap"],
                snack: ["Boiled eggs", "Banana", "Peanuts"],
                dinner: ["Chicken curry with rice", "Egg bhurji with roti", "Fish with potatoes"]
            },
            mid: {
                breakfast: ["Protein smoothie with banana", "Greek yogurt bowl", "Omelette with spinach and toast"],
                lunch: ["Grilled chicken rice bowl", "Fish with quinoa", "Egg fried rice with veggies"],
                snack: ["Protein shake", "Trail mix", "Cottage cheese bowl"],
                dinner: ["Chicken salad plate", "Baked fish with potatoes", "Lean meat with rice"]
            },
            high: {
                breakfast: ["Chicken sausage omelette", "Greek yogurt parfait with seeds", "Avocado toast with scrambled eggs"],
                lunch: ["Chicken burrito bowl", "Salmon quinoa salad", "Turkey wrap with greens"],
                snack: ["Hard-boiled eggs and nuts", "Chicken bites with hummus", "Protein smoothie with berries"],
                dinner: ["Herb chicken with roasted vegetables", "Grilled fish with couscous", "Lean steak with sweet potato"]
            },
            premium: {
                breakfast: ["Smoked salmon toast with avocado", "Eggs royale with sourdough", "High-protein smoothie bowl"],
                lunch: ["Garlic chicken platter with quinoa", "Seared fish with herb rice", "Premium chicken Caesar wrap"],
                snack: ["Salmon bites with crackers", "Luxury protein shake", "Cheese and turkey plate"],
                dinner: ["Grilled salmon with mashed potato", "Chicken breast with asparagus", "Steak with roasted vegetables"]
            }
        }
    },
    "Vegan": {
        protein: ["Tempeh", "Chickpeas", "Soy Chunks", "Hemp Seeds"],
        carbs: ["Quinoa", "Potatoes", "Bananas", "Oats"],
        fats: ["Flaxseeds", "Walnuts", "Peanut Butter", "Avocado"],
        budgetMealOptions: {
            low: {
                breakfast: ["Banana oats", "Peanut butter toast", "Smoothie with banana"],
                lunch: ["Chickpea rice bowl", "Soy chunk curry", "Dal with rice"],
                snack: ["Hummus with carrots", "Banana with peanut butter", "Roasted chana"],
                dinner: ["Chana masala with rice", "Tofu stir-fry", "Potato curry with roti"]
            },
            mid: {
                breakfast: ["Smoothie with banana and peanut butter", "Oats with chia and fruits", "Tofu scramble"],
                lunch: ["Chickpea quinoa bowl", "Soy chunk curry with rice", "Tempeh stir-fry"],
                snack: ["Trail mix", "Banana with peanut butter", "Hummus with carrots"],
                dinner: ["Vegan curry with brown rice", "Chickpea salad bowl", "Tofu noodle stir-fry"]
            },
            high: {
                breakfast: ["Vegan smoothie bowl", "Protein oats with almond butter", "Avocado toast with tofu"],
                lunch: ["Tempeh burrito bowl", "Quinoa chickpea salad", "Tofu pesto pasta"],
                snack: ["Trail mix with seeds", "Nut butter rice cakes", "Smoothie with soy milk"],
                dinner: ["Stuffed sweet potatoes with beans", "Vegan mushroom risotto", "Tofu fajita bowl"]
            },
            premium: {
                breakfast: ["Acai bowl with granola and nuts", "Tofu scramble with avocado toast", "High-protein smoothie with hemp seeds"],
                lunch: ["Premium tempeh quinoa plate", "Gourmet chickpea salad with olives", "Sesame tofu rice bowl"],
                snack: ["Cashew cheese plate", "Protein smoothie with berries", "Luxury trail mix"],
                dinner: ["Vegan steak with mashed potato", "Tofu steak with roasted vegetables", "Creamy mushroom pasta with peas"]
            }
        }
    },
    "Eggetarian": {
        protein: ["Egg Whites", "Whole Eggs", "Cottage Cheese"],
        carbs: ["Basmati Rice", "Oats", "Whole Wheat Bread", "Sweet Potato"],
        fats: ["Egg Yolks", "Almond Butter", "Olive Oil"],
        budgetMealOptions: {
            low: {
                breakfast: ["Egg white scramble with oats", "Boiled eggs and toast", "Fruit with cottage cheese"],
                lunch: ["Egg rice bowl", "Vegetable omelette with rice", "Cottage cheese wrap"],
                snack: ["Boiled eggs", "Banana", "Peanuts"],
                dinner: ["Egg curry with rice", "Vegetable pulao with egg", "Dal with roti"]
            },
            mid: {
                breakfast: ["Cottage cheese bowl with fruits", "Vegetable omelette", "Egg bhurji with toast"],
                lunch: ["Egg rice bowl", "Cottage cheese wrap", "Vegetable pulao with egg"],
                snack: ["Boiled eggs", "Cottage cheese", "Fruit with nuts"],
                dinner: ["Egg curry with rice", "Stuffed paratha with curd", "Vegetable omelette with salad"]
            },
            high: {
                breakfast: ["Spinach omelette with avocado toast", "Protein oats with eggs", "Yogurt bowl with seeds"],
                lunch: ["Egg and vegetable pita", "Cottage cheese quinoa bowl", "Stuffed paratha with salad"],
                snack: ["Cheese and fruit plate", "Boiled eggs with nuts", "Protein smoothie"],
                dinner: ["Egg biryani with raita", "Cottage cheese steak with potatoes", "Vegetable lasagna with salad"]
            },
            premium: {
                breakfast: ["Eggs florentine on sourdough", "Cottage cheese bowl with berries and honey", "Avocado omelette with herbs"],
                lunch: ["Luxury egg rice bowl with grilled veggies", "Cottage cheese platter with quinoa", "Paneer and egg wrap"],
                snack: ["Premium nuts and cheese", "Greek yogurt with berries", "Fruit bowl with honey"],
                dinner: ["Egg curry with saffron rice", "Stuffed paratha with gourmet salad", "Vegetable omelette with artisan bread"]
            }
        }
    }
};

// ==========================================
// MAIN APP CONTROLLER
// ==========================================
const STORAGE_KEY = 'wellness-tracker-data';
const WELLNESS_CHANNEL = 'wellness-sync-channel';

function renderWellnessSummary() {
    const wellnessSummary = document.getElementById("wellness-summary");
    if (!wellnessSummary) return;

    try {
        const storedLocal = localStorage.getItem(STORAGE_KEY);
        const storedSession = sessionStorage.getItem(STORAGE_KEY);
        const raw = storedLocal || storedSession || '[]';
        const entries = raw ? JSON.parse(raw) : [];
        const totalSteps = Array.isArray(entries)
            ? entries.reduce((sum, entry) => sum + Number(entry?.steps || 0), 0)
            : 0;

        if (totalSteps > 0) {
            wellnessSummary.innerHTML = `Total synced steps: <strong>${totalSteps.toLocaleString()}</strong>.`;
        } else {
            wellnessSummary.textContent = 'No step data has been saved yet.';
        }
    } catch (error) {
        wellnessSummary.textContent = 'Unable to load wellness data right now.';
    }
}

function initializePlanner() {
    renderWellnessSummary();

    if (typeof BroadcastChannel !== 'undefined') {
        const channel = new BroadcastChannel(WELLNESS_CHANNEL);
        channel.onmessage = (event) => {
            if (event.data && event.data.type === 'wellness-update') {
                renderWellnessSummary();
            }
        };
    }

    window.addEventListener('storage', renderWellnessSummary);

    const form = document.querySelector("form");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            
            // 1. Fetch Form Inputs
            const name = document.querySelector('input[name="name"]').value || "User";
            const age = parseFloat(document.querySelector('input[name="age"]').value);
            const gender = document.querySelector('select[name="gender"]').value;
            const height = parseFloat(document.querySelector('input[name="height"]').value);
            const weight = parseFloat(document.querySelector('input[name="weight"]').value);
            const goal = document.getElementById("goal").value;
            const activity = document.getElementById("activity").value;
            const workoutDays = parseInt(document.getElementById("workoutDays").value) || 0;
            const dietType = document.getElementById("dietType").value;
            const foodBudget = parseFloat(document.getElementById("foodBudget").value) || 0;
            const sleepHours = parseFloat(document.getElementById("sleepHours").value);

            // Validation
            if (!age || !height || !weight) {
                alert("Please fill in Age, Height, and Weight to generate your plan.");
                return;
            }

            // 2. Run Calculations
            const metrics = calculateMetrics(gender, age, height, weight, activity, goal);
            const workoutPlan = generateWorkoutPlan(goal, workoutDays, activity);
            const dietPlan = generateDietPlan(dietType, metrics.calories, metrics.mealCount, foodBudget);
            const sleepNote = sleepHours < 8
                ? "⚠️ Your sleep is below 8 hours. Try to fix your sleep by going to bed earlier, avoiding screens before bed, and keeping a regular bedtime routine."
                : "😴 Your sleep looks good. Keep maintaining a consistent sleep schedule.";

            // 3. Save and Navigate
            const resultData = { name, metrics, workoutPlan, dietPlan, sleepNote };
            sessionStorage.setItem("nutriPlanResult", JSON.stringify(resultData));
            window.location.href = "results.html";
        });
    }

    const resultsRoot = document.getElementById("results-root");
    if (resultsRoot) {
        const savedResult = sessionStorage.getItem("nutriPlanResult");
        if (savedResult) {
            const parsed = JSON.parse(savedResult);
            renderDashboard(parsed.name, parsed.metrics, parsed.workoutPlan, parsed.dietPlan, parsed.sleepNote);
        }
    }
}

initializePlanner();

// ==========================================
// CALCULATION LOGIC
// ==========================================
function calculateMetrics(gender, age, height, weight, activity, goal) {
    // BMI
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    let bmiCategory = "Healthy";
    if (bmi < 18.5) bmiCategory = "Underweight";
    else if (bmi < 25) bmiCategory = "Healthy";
    else if (bmi < 30) bmiCategory = "Overweight";
    else bmiCategory = "Obese";

    // BMR (Mifflin-St Jeor Equation)
    let bmr = (10 * weight) + (6.25 * height) - (5 * age);
    bmr = gender === "Male" ? bmr + 5 : bmr - 161;

    // TDEE (Total Daily Energy Expenditure)
    const multiplier = activityMultipliers[activity] || 1.2;
    let calories = bmr * multiplier;

    // Goal Adjustments
    switch (goal) {
        case "Weight Loss": calories -= 500; break;
        case "Weight Gain": calories += 400; break;
        case "Muscle Gain": calories += 250; break;
        default: break;
    }

    calories = Math.max(1400, Math.round(calories));

    // Macro Distribution
    let proteinPerKg = goal === "Weight Loss" ? 2.0 : goal === "Muscle Gain" ? 2.2 : 1.8;
    const protein = Math.round(weight * proteinPerKg);

    let fatPercent = goal === "Weight Loss" ? 0.25 : goal === "Muscle Gain" ? 0.28 : 0.27;
    const fat = Math.round((calories * fatPercent) / 9);
    const carbs = Math.round((calories - (protein * 4) - (fat * 9)) / 4);

    // Hydration and daily essentials
    const water = ((weight * 35) / 1000).toFixed(1);
    const fiberGoal = gender === "Female" ? 25 : 38;

    let stepGoal = 8000;
    if (goal === "Weight Loss") stepGoal = 10000;
    else if (goal === "Muscle Gain" || goal === "Weight Gain") stepGoal = 9000;

    let idealWeight;
    if (gender === "Male") idealWeight = (height - 100) * 0.9;
    else if (gender === "Female") idealWeight = (height - 100) * 0.85;
    else idealWeight = (height - 100) * 0.88;
    idealWeight = Number(idealWeight.toFixed(1));

    const mealCount = goal === "Weight Loss" ? 4 : goal === "Muscle Gain" ? 5 : 3;

    return {
        bmi,
        bmiCategory,
        bmr: Math.round(bmr),
        calories,
        protein,
        carbs,
        fat,
        water,
        fiberGoal,
        stepGoal,
        idealWeight,
        mealCount
    };
}

// ==========================================
// WORKOUT & DIET GENERATORS
// ==========================================
function generateWorkoutPlan(goal, days, activity) {
    const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const workoutDays = Math.max(0, Math.min(days || 0, 7));

    const isLightActivity = activity === "Sedentary (Little Exercise)";
    const isModerateActivity = activity === "Lightly Active" || activity === "Moderately Active";
    const isHighActivity = activity === "Very Active" || activity === "Athlete";

    if (workoutDays === 0) {
        return dayNames.map(day => `${day}: Walk 8,000-10,000 steps + light stretching`);
    }

    let workoutTemplates = [];

    if (isLightActivity) {
        workoutTemplates = [
            "Easy Walk + Mobility",
            "Light Stretching + Core",
            "Short Walk + Breathing",
            "Gentle Yoga",
            "Easy Mobility Session",
            "Light Walk",
            "Recovery Stretch"
        ];
    } else if (isModerateActivity) {
        workoutTemplates = (goal === "Weight Loss" || goal === "Maintain Weight")
            ? [
                "Full Body Strength Training",
                "Cardio + Core Session",
                "Lower Body Strength",
                "HIIT / Intervals",
                "Upper Body Strength",
                "Active Recovery + Mobility",
                "Long Walk + Stretching"
            ]
            : [
                "Push Day (Chest/Shoulders/Triceps)",
                "Pull Day (Back/Biceps)",
                "Legs + Core",
                "Upper Body Hypertrophy",
                "Lower Body Hypertrophy",
                "Active Recovery + Mobility",
                "Long Walk + Stretching"
            ];
    } else if (isHighActivity) {
        workoutTemplates = [
            "High-Intensity Strength + Cardio",
            "Power Training + Intervals",
            "Lower Body Power Session",
            "Upper Body Strength + Core",
            "Endurance + HIIT",
            "Recovery Mobility + Light Cardio",
            "Long Run / Bike + Stretching"
        ];
    } else {
        workoutTemplates = [
            "Full Body Strength Training",
            "Cardio + Core Session",
            "Lower Body Strength",
            "HIIT / Intervals",
            "Upper Body Strength",
            "Active Recovery + Mobility",
            "Long Walk + Stretching"
        ];
    }

    return dayNames.map((day, index) => {
        if (index < workoutDays) {
            const template = workoutTemplates[index % workoutTemplates.length];
            return `${day}: ${template}`;
        }
        return `${day}: Rest / Light Walk / Stretching`;
    });
}

function getBudgetTier(budget) {
    if (!budget || budget <= 0) {
        return { label: "₹250/day", style: "budget-friendly staples", tier: 1 };
    }

    if (budget > 2500) {
        return { label: "₹2500+/day", style: "premium ingredients with a single high-quality plan", tier: 11 };
    }

    const tier = Math.max(1, Math.min(10, Math.round(budget / 250)));
    const label = `₹${tier * 250}/day`;
    const style = tier <= 2
        ? "budget-friendly staples"
        : tier <= 4
            ? "balanced everyday meals"
            : tier <= 6
                ? "healthy mix with extra protein"
                : tier <= 8
                    ? "comfort meals with better ingredients"
                    : "premium quality options";

    return { label, style, tier };
}

function getBudgetLevel(budget) {
    if (!budget || budget <= 0) return "low";
    if (budget > 2500) return "premium";
    if (budget >= 1500) return "high";
    if (budget >= 750) return "mid";
    return "low";
}

function getMealChoices(food, mealType, budgetTier, displayLimit) {
    if (budgetTier.tier >= 11) {
        return (food.budgetMealOptions?.premium?.[mealType] || []).slice(0, displayLimit);
    }

    const levels = ["low", "mid", "high", "premium"];
    const allOptions = levels.flatMap(level => food.budgetMealOptions?.[level]?.[mealType] || []);

    if (!allOptions.length) return [];

    const startIndex = (budgetTier.tier - 1) * 2 % allOptions.length;
    const rotated = allOptions.slice(startIndex).concat(allOptions.slice(0, startIndex));
    return rotated.slice(0, displayLimit);
}

function generateDietPlan(dietType, totalCalories, mealCount = 3, budget = 0) {
    const food = dietTemplates[dietType] || dietTemplates["Vegetarian"];
    const safeMealCount = Math.max(3, Math.min(mealCount, 6));
    const budgetTier = getBudgetTier(budget);
    const budgetLevel = getBudgetLevel(budget);

    const mealCalories = {
        breakfast: Math.round(totalCalories * (safeMealCount >= 5 ? 0.22 : 0.25)),
        lunch: Math.round(totalCalories * (safeMealCount >= 5 ? 0.30 : 0.35)),
        snacks: Math.round(totalCalories * (safeMealCount >= 5 ? 0.10 : 0.15)),
        dinner: Math.round(totalCalories * (safeMealCount >= 5 ? 0.18 : 0.25))
    };

    const displayLimit = budgetTier.tier >= 11 ? 3 : budgetLevel === "premium" || budgetLevel === "high" ? 3 : 2;
    const breakfastChoices = getMealChoices(food, "breakfast", budgetTier, displayLimit).map(option => `<li>• ${option}</li>`).join("");
    const lunchChoices = getMealChoices(food, "lunch", budgetTier, displayLimit).map(option => `<li>• ${option}</li>`).join("");
    const snackChoices = getMealChoices(food, "snack", budgetTier, displayLimit).map(option => `<li>• ${option}</li>`).join("");
    const dinnerChoices = getMealChoices(food, "dinner", budgetTier, displayLimit).map(option => `<li>• ${option}</li>`).join("");

    return {
        breakfast: `Around ${mealCalories.breakfast} kcal • ${budgetTier.label} (${budgetTier.style}). Pick one: <ul style="margin: 6px 0 0 18px;">${breakfastChoices}</ul>`,
        lunch: `Around ${mealCalories.lunch} kcal • ${budgetTier.label} (${budgetTier.style}). Pick one: <ul style="margin: 6px 0 0 18px;">${lunchChoices}</ul>`,
        snacks: `Around ${mealCalories.snacks} kcal • ${budgetTier.label} (${budgetTier.style}). Pick one: <ul style="margin: 6px 0 0 18px;">${snackChoices}</ul>`,
        dinner: `Around ${mealCalories.dinner} kcal • ${budgetTier.label} (${budgetTier.style}). Pick one: <ul style="margin: 6px 0 0 18px;">${dinnerChoices}</ul>`,
        mealCount: safeMealCount,
        mealCalories,
        budgetTier: budgetTier.label,
        budgetNote: `${budgetTier.label} plan • ${budgetTier.style}`
    };
}

// ==========================================
// DYNAMIC DASHBOARD RENDERING UI
// ==========================================
function renderDashboard(name, metrics, workout, diet, sleepNote) {
    const target = document.getElementById("results-root") || document.querySelector(".container");
    if (!target) return;

    target.innerHTML = "";

    const workoutItems = workout.map(ex => `<li style="margin-bottom: 8px;">🏋️ ${ex}</li>`).join("");

    const content = `
        <div style="background: rgba(255,255,255,0.17); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.25); border-radius: 24px; padding: 30px; color: white; box-shadow: 0 18px 40px rgba(15, 23, 42, 0.2);">
            <h2 style="text-align: center; margin-bottom: 25px; font-size: 28px;">📊 Personalized Plan for ${name}</h2>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 15px; margin-bottom: 30px;">
                <div style="background: rgba(255,255,255,0.16); padding: 15px; border-radius: 15px; text-align: center; box-shadow: inset 0 1px 0 rgba(255,255,255,0.25);">
                    <p style="font-size: 14px; opacity: 0.8;">BMI</p>
                    <h3 style="font-size: 22px; margin-top: 5px;">${metrics.bmi}</h3>
                </div>
                <div style="background: rgba(255,255,255,0.16); padding: 15px; border-radius: 15px; text-align: center; box-shadow: inset 0 1px 0 rgba(255,255,255,0.25);">
                    <p style="font-size: 14px; opacity: 0.8;">BMI Status</p>
                    <h3 style="font-size: 18px; margin-top: 5px;">${metrics.bmiCategory}</h3>
                </div>
                <div style="background: rgba(255,255,255,0.16); padding: 15px; border-radius: 15px; text-align: center; box-shadow: inset 0 1px 0 rgba(255,255,255,0.25);">
                    <p style="font-size: 14px; opacity: 0.8;">Target Calories</p>
                    <h3 style="font-size: 22px; margin-top: 5px; color: #00ffcc;">${metrics.calories} kcal</h3>
                </div>
                <div style="background: rgba(255,255,255,0.16); padding: 15px; border-radius: 15px; text-align: center; box-shadow: inset 0 1px 0 rgba(255,255,255,0.25);">
                    <p style="font-size: 14px; opacity: 0.8;">Protein</p>
                    <h3 style="font-size: 22px; margin-top: 5px;">${metrics.protein}g</h3>
                </div>
                <div style="background: rgba(255,255,255,0.16); padding: 15px; border-radius: 15px; text-align: center; box-shadow: inset 0 1px 0 rgba(255,255,255,0.25);">
                    <p style="font-size: 14px; opacity: 0.8;">Carbs</p>
                    <h3 style="font-size: 22px; margin-top: 5px;">${metrics.carbs}g</h3>
                </div>
                <div style="background: rgba(255,255,255,0.16); padding: 15px; border-radius: 15px; text-align: center; box-shadow: inset 0 1px 0 rgba(255,255,255,0.25);">
                    <p style="font-size: 14px; opacity: 0.8;">Fats</p>
                    <h3 style="font-size: 22px; margin-top: 5px;">${metrics.fat}g</h3>
                </div>
                <div style="background: rgba(255,255,255,0.16); padding: 15px; border-radius: 15px; text-align: center; box-shadow: inset 0 1px 0 rgba(255,255,255,0.25);">
                    <p style="font-size: 14px; opacity: 0.8;">Water Goal</p>
                    <h3 style="font-size: 22px; margin-top: 5px;">💧 ${metrics.water}L</h3>
                </div>
                <div style="background: rgba(255,255,255,0.16); padding: 15px; border-radius: 15px; text-align: center; box-shadow: inset 0 1px 0 rgba(255,255,255,0.25);">
                    <p style="font-size: 14px; opacity: 0.8;">Ideal Weight</p>
                    <h3 style="font-size: 20px; margin-top: 5px;">${metrics.idealWeight} kg</h3>
                </div>
            </div>

            <div style="background: rgba(15, 23, 42, 0.18); padding: 20px; border-radius: 16px; margin-bottom: 25px; border: 1px solid rgba(255,255,255,0.15);">
                <h4 style="margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 5px;">📌 Daily Essentials</h4>
                <p style="margin-bottom: 8px;"><strong>Fiber Goal:</strong> ${metrics.fiberGoal}g/day</p>
                <p style="margin-bottom: 8px;"><strong>Step Goal:</strong> ${metrics.stepGoal} steps/day</p>
                <p style="margin-bottom: 8px;"><strong>Meal Frequency:</strong> ${diet.mealCount} meals/day</p>
                <p style="margin-bottom: 8px;"><strong>Food Budget:</strong> ${diet.budgetTier} • ${diet.budgetNote}</p>
                <p><strong>Sleep Note:</strong> ${sleepNote}</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px;">
                <div style="background: rgba(15, 23, 42, 0.18); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.15);">
                    <h4 style="margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 5px;">🍳 Meal Blueprint</h4>
                    <p style="margin-bottom: 10px;"><strong>🌅 Breakfast:</strong> ${diet.breakfast}</p>
                    <p style="margin-bottom: 10px;"><strong>☀️ Lunch:</strong> ${diet.lunch}</p>
                    <p style="margin-bottom: 10px;"><strong>🥜 Snacks:</strong> ${diet.snacks}</p>
                    <p><strong>🌙 Dinner:</strong> ${diet.dinner}</p>
                </div>

                <div style="background: rgba(15, 23, 42, 0.18); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.15);">
                    <h4 style="margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 5px;">💪 Weekly Split Schedule</h4>
                    <ul style="list-style: none; padding: 0;">
                        ${workoutItems}
                    </ul>
                </div>
            </div>
        </div>
    `;

    target.innerHTML = content;
    target.scrollIntoView({ behavior: 'smooth' });
}