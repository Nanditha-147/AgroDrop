
// AgriSmart - Multilingual Water Management

const TANK_CAPACITY = 1000;

let estimatedDailyNeed = 0;
let pumpStatus = false;
let currentLanguage = "en";

const translations = {
    en: {
        subtitle: "Smart Agricultural Water Management",
        language: "Select Language",
        home: "Home",
        storage: "Water Storage",
        requirement: "Water Needed",
        pump: "Pump Control",
        management: "Water Usage",
        hero: "Save Water. Grow Better.",
        welcome: "Manage water easily and grow healthy crops.",
        storageTitle: "💧 Water Storage",
        available: "Available Water",
        tankName: "Water Storage Tank",
        enterStored: "Enter Stored Water (Litres)",
        updateLevel: "Update Water Level",
        cropTitle: "🌱 Crop Water Requirement",
        selectCrop: "Select Crop",
        rice: "Rice",
        tomato: "Tomato",
        ragi: "Ragi",
        sugarcane: "Sugarcane",
        farmArea: "Enter Farm Area (Square Metres)",
        calculate: "Calculate Water Needed",
        result: "Water requirement will appear here.",
        estimateNote: "Water requirement is an estimate.",
        pumpTitle: "⚙️ Pump Control",
        pumpStatusLabel: "Pump Status:",
        turnOn: "Turn Pump ON",
        turnOff: "Turn Pump OFF",
        pumpNote: "Control the irrigation pump easily.",
        managementTitle: "📊 Water Management",
        dailyUsage: "Daily Water Usage",
        enterUsed: "Enter Water Used Today (Litres)",
        updateUsage: "Update Water Usage",
        summary: "Water Summary",
        storedLabel: "Water Stored:",
        usedLabel: "Water Used:",
        remainingLabel: "Water Remaining:",
        availableMessage: "Water supply is available.",
        savingMessage: "Use water carefully.",
        footer: "AgriSmart | Smart Water, Better Farming 💧",
        litres: "Litres",
        availablePercent: "% Available",
        invalidWater: "Enter water between 0 and 1000 litres.",
        invalidArea: "Please enter a valid farm area.",
        waterNeeded: "Estimated Water Needed: ",
        perDay: " Litres per day",
        invalidUsage: "Water used cannot exceed available stored water.",
        lowWater: "⚠️ Low Water Level!",
        refill: "Please save water and refill the tank.",
        insufficient: "⚠️ Water May Be Insufficient",
        insufficientAdvice: "Available water is less than the estimated crop requirement.",
        enough: "✅ Water Available",
        enoughAdvice: "Water supply is available. Use water carefully."
    },

    kn: {
        subtitle: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ನೀರಿನ ನಿರ್ವಹಣೆ",
        language: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        home: "ಮುಖಪುಟ",
        storage: "ನೀರಿನ ಸಂಗ್ರಹ",
        requirement: "ನೀರಿನ ಅವಶ್ಯಕತೆ",
        pump: "ಪಂಪ್ ನಿಯಂತ್ರಣ",
        management: "ನೀರಿನ ಬಳಕೆ",
        hero: "ನೀರು ಉಳಿಸಿ. ಉತ್ತಮ ಬೆಳೆ ಬೆಳೆಯಿರಿ.",
        welcome: "ನೀರನ್ನು ಸುಲಭವಾಗಿ ನಿರ್ವಹಿಸಿ, ಉತ್ತಮ ಬೆಳೆ ಬೆಳೆಯಿರಿ.",
        storageTitle: "💧 ನೀರಿನ ಸಂಗ್ರಹ",
        available: "ಲಭ್ಯವಿರುವ ನೀರು",
        tankName: "ನೀರಿನ ಟ್ಯಾಂಕ್",
        enterStored: "ಸಂಗ್ರಹಿಸಿದ ನೀರನ್ನು ನಮೂದಿಸಿ (ಲೀಟರ್)",
        updateLevel: "ನೀರಿನ ಮಟ್ಟ ನವೀಕರಿಸಿ",
        cropTitle: "🌱 ಬೆಳೆಗೆ ಬೇಕಾದ ನೀರು",
        selectCrop: "ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        rice: "ಭತ್ತ",
        tomato: "ಟೊಮೆಟೊ",
        ragi: "ರಾಗಿ",
        sugarcane: "ಕಬ್ಬು",
        farmArea: "ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ (ಚದರ ಮೀಟರ್)",
        calculate: "ಬೇಕಾದ ನೀರನ್ನು ಲೆಕ್ಕಹಾಕಿ",
        result: "ನೀರಿನ ಅವಶ್ಯಕತೆ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",
        estimateNote: "ಇದು ಅಂದಾಜು ನೀರಿನ ಪ್ರಮಾಣವಾಗಿದೆ.",
        pumpTitle: "⚙️ ಪಂಪ್ ನಿಯಂತ್ರಣ",
        pumpStatusLabel: "ಪಂಪ್ ಸ್ಥಿತಿ:",
        turnOn: "ಪಂಪ್ ಆನ್ ಮಾಡಿ",
        turnOff: "ಪಂಪ್ ಆಫ್ ಮಾಡಿ",
        pumpNote: "ನೀರಾವರಿ ಪಂಪ್ ಅನ್ನು ಸುಲಭವಾಗಿ ನಿಯಂತ್ರಿಸಿ.",
        managementTitle: "📊 ನೀರಿನ ನಿರ್ವಹಣೆ",
        dailyUsage: "ದೈನಂದಿನ ನೀರಿನ ಬಳಕೆ",
        enterUsed: "ಇಂದು ಬಳಸಿದ ನೀರನ್ನು ನಮೂದಿಸಿ (ಲೀಟರ್)",
        updateUsage: "ನೀರಿನ ಬಳಕೆಯನ್ನು ನವೀಕರಿಸಿ",
        summary: "ನೀರಿನ ವಿವರ",
        storedLabel: "ಸಂಗ್ರಹಿಸಿದ ನೀರು:",
        usedLabel: "ಬಳಸಿದ ನೀರು:",
        remainingLabel: "ಉಳಿದ ನೀರು:",
        availableMessage: "ನೀರು ಲಭ್ಯವಿದೆ.",
        savingMessage: "ನೀರನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಬಳಸಿ.",
        footer: "AgriSmart | ಸ್ಮಾರ್ಟ್ ನೀರು, ಉತ್ತಮ ಕೃಷಿ 💧",
        litres: "ಲೀಟರ್",
        availablePercent: "% ಲಭ್ಯವಿದೆ",
        invalidWater: "0 ರಿಂದ 1000 ಲೀಟರ್ ಒಳಗಿನ ಮೌಲ್ಯ ನಮೂದಿಸಿ.",
        invalidArea: "ಸರಿಯಾದ ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ ನಮೂದಿಸಿ.",
        waterNeeded: "ಅಂದಾಜು ಬೇಕಾದ ನೀರು: ",
        perDay: " ಲೀಟರ್ / ದಿನ",
        invalidUsage: "ಬಳಸಿದ ನೀರು ಸಂಗ್ರಹಿಸಿದ ನೀರಿಗಿಂತ ಹೆಚ್ಚಿರಬಾರದು.",
        lowWater: "⚠️ ನೀರಿನ ಮಟ್ಟ ಕಡಿಮೆಯಾಗಿದೆ!",
        refill: "ನೀರನ್ನು ಉಳಿಸಿ ಮತ್ತು ಟ್ಯಾಂಕ್ ತುಂಬಿಸಿ.",
        insufficient: "⚠️ ನೀರು ಸಾಕಾಗದೇ ಇರಬಹುದು",
        insufficientAdvice: "ಬೆಳೆಗೆ ಬೇಕಾದ ಅಂದಾಜು ನೀರಿಗಿಂತ ಲಭ್ಯವಿರುವ ನೀರು ಕಡಿಮೆ ಇದೆ.",
        enough: "✅ ನೀರು ಲಭ್ಯವಿದೆ",
        enoughAdvice: "ನೀರು ಲಭ್ಯವಿದೆ. ಎಚ್ಚರಿಕೆಯಿಂದ ಬಳಸಿ."
    },

    hi: {
        subtitle: "स्मार्ट कृषि जल प्रबंधन",
        language: "भाषा चुनें",
        home: "होम",
        storage: "पानी का भंडारण",
        requirement: "पानी की आवश्यकता",
        pump: "पंप नियंत्रण",
        management: "पानी का उपयोग",
        hero: "पानी बचाएँ। बेहतर फसल उगाएँ।",
        welcome: "पानी का आसान प्रबंधन करें और अच्छी फसल उगाएँ।",
        storageTitle: "💧 पानी का भंडारण",
        available: "उपलब्ध पानी",
        tankName: "पानी की टंकी",
        enterStored: "संग्रहित पानी दर्ज करें (लीटर)",
        updateLevel: "पानी का स्तर अपडेट करें",
        cropTitle: "🌱 फसल के लिए पानी की आवश्यकता",
        selectCrop: "फसल चुनें",
        rice: "चावल",
        tomato: "टमाटर",
        ragi: "रागी",
        sugarcane: "गन्ना",
        farmArea: "खेत का क्षेत्रफल (वर्ग मीटर)",
        calculate: "पानी की आवश्यकता जानें",
        result: "पानी की आवश्यकता यहाँ दिखाई देगी।",
        estimateNote: "यह पानी की अनुमानित मात्रा है।",
        pumpTitle: "⚙️ पंप नियंत्रण",
        pumpStatusLabel: "पंप की स्थिति:",
        turnOn: "पंप चालू करें",
        turnOff: "पंप बंद करें",
        pumpNote: "सिंचाई पंप को आसानी से नियंत्रित करें।",
        managementTitle: "📊 जल प्रबंधन",
        dailyUsage: "दैनिक पानी का उपयोग",
        enterUsed: "आज उपयोग किया गया पानी दर्ज करें (लीटर)",
        updateUsage: "पानी का उपयोग अपडेट करें",
        summary: "पानी का विवरण",
        storedLabel: "संग्रहित पानी:",
        usedLabel: "उपयोग किया गया पानी:",
        remainingLabel: "बचा हुआ पानी:",
        availableMessage: "पानी उपलब्ध है।",
        savingMessage: "पानी का सावधानी से उपयोग करें।",
        footer: "AgriSmart | स्मार्ट पानी, बेहतर खेती 💧",
        litres: "लीटर",
        availablePercent: "% उपलब्ध",
        invalidWater: "0 से 1000 लीटर के बीच पानी दर्ज करें।",
        invalidArea: "कृपया सही खेत का क्षेत्रफल दर्ज करें।",
        waterNeeded: "अनुमानित पानी की आवश्यकता: ",
        perDay: " लीटर प्रतिदिन",
        invalidUsage: "उपयोग किया गया पानी उपलब्ध पानी से अधिक नहीं हो सकता।",
        lowWater: "⚠️ पानी का स्तर कम है!",
        refill: "पानी बचाएँ और टंकी फिर से भरें।",
        insufficient: "⚠️ पानी पर्याप्त नहीं हो सकता",
        insufficientAdvice: "उपलब्ध पानी फसल की अनुमानित आवश्यकता से कम है।",
        enough: "✅ पानी उपलब्ध है",
        enoughAdvice: "पानी उपलब्ध है। सावधानी से उपयोग करें।"
    }
};


// CHANGE LANGUAGE
function changeLanguage() {
    currentLanguage = document.getElementById("language").value;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        element.innerText = translations[currentLanguage][key];
    });

    document.documentElement.lang = currentLanguage === "kn" ? "kn" :
        currentLanguage === "hi" ? "hi" : "en";

    updateWater();
    calculateWater();
}


// TRANSLATION HELPER
function t(key) {
    return translations[currentLanguage][key];
}


// UPDATE WATER STORAGE
function updateWater() {
    const water = Number(document.getElementById("storedWater").value);

    if (!Number.isFinite(water) || water < 0 || water > TANK_CAPACITY) {
        alert(t("invalidWater"));
        return;
    }

    const percentage = water / TANK_CAPACITY * 100;

    document.getElementById("tankLevel").innerText =
        water + " " + t("litres");

    document.getElementById("tankPercentage").innerText =
        percentage.toFixed(0) + t("availablePercent");

    document.getElementById("tankBar").style.width = percentage + "%";
    document.getElementById("tankVisual").style.height = percentage + "%";

    document.getElementById("summaryStored").innerText = water + " L";

    updateUsage();
}


// CALCULATE CROP WATER
function calculateWater() {
    const crop = document.getElementById("crop").value;
    const area = Number(document.getElementById("area").value);

    if (!Number.isFinite(area) || area <= 0) {
        alert(t("invalidArea"));
        return;
    }

    const waterRates = {
        rice: 5,
        tomato: 3,
        ragi: 2,
        sugarcane: 4
    };

    estimatedDailyNeed = waterRates[crop] * area;

    document.getElementById("waterResult").innerText =
        t("waterNeeded") +
        estimatedDailyNeed.toLocaleString("en-IN") +
        t("perDay");

    updateUsage();
}


// PUMP ON
function pumpOn() {
    pumpStatus = true;
    document.getElementById("pumpStatus").innerText =
        currentLanguage === "kn" ? "ಆನ್" :
        currentLanguage === "hi" ? "चालू" : "ON";

    document.getElementById("pumpStatus").style.color = "green";
}


// PUMP OFF
function pumpOff() {
    pumpStatus = false;
    document.getElementById("pumpStatus").innerText =
        currentLanguage === "kn" ? "ಆಫ್" :
        currentLanguage === "hi" ? "बंद" : "OFF";

    document.getElementById("pumpStatus").style.color = "red";
}


// WATER MANAGEMENT
function updateUsage() {
    const stored = Number(document.getElementById("storedWater").value);
    const used = Number(document.getElementById("waterUsed").value);

    if (!Number.isFinite(used) || used < 0 || used > stored) {
        alert(t("invalidUsage"));
        document.getElementById("waterUsed").value = 0;
        return;
    }

    const remaining = stored - used;

    document.getElementById("summaryStored").innerText = stored + " L";
    document.getElementById("summaryUsed").innerText = used + " L";
    document.getElementById("remainingWater").innerText = remaining + " L";

    const warning = document.getElementById("waterWarning");
    const advice = document.getElementById("savingAdvice");

    if (remaining <= 100) {
        warning.innerText = t("lowWater");
        warning.style.color = "red";
        advice.innerText = t("refill");
    } else if (estimatedDailyNeed > 0 && remaining < estimatedDailyNeed) {
        warning.innerText = t("insufficient");
        warning.style.color = "orange";
        advice.innerText = t("insufficientAdvice");
    } else {
        warning.innerText = t("enough");
        warning.style.color = "green";
        advice.innerText = t("enoughAdvice");
    }
}


// INITIAL DISPLAY
window.onload = function () {
    changeLanguage();
};
