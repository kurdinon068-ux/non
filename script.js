// ================= ١. لۆجیکی زمان =================
const langBtn = document.getElementById('langBtn');
const checkKu = document.getElementById('checkKu');
const checkEn = document.getElementById('checkEn');
let currentLang = 'ku'; 

function toggleLanguage() {
    if (currentLang === 'ku') {
        setLanguage('en');
    } else {
        setLanguage('ku');
    }
}

function setLanguage(lang) {
    currentLang = lang;
    if (lang === 'en') {
        document.body.classList.add('en-mode');
        langBtn.innerText = 'KU';
        checkEn.style.display = 'inline-block';
        checkKu.style.display = 'none';
    } else {
        document.body.classList.remove('en-mode');
        langBtn.innerText = 'ENG';
        checkEn.style.display = 'none';
        checkKu.style.display = 'inline-block';
    }
    closePopup('langPopup'); 
}

// ================= ٢. لۆجیکی مێنیو =================
const sidebar = document.getElementById('sidebar');

function toggleMenu() {
    sidebar.classList.toggle('active');
}

// ================= ٣. لۆجیکی پۆپ ئەپ =================
function openPopup(id) {
    document.getElementById(id).classList.add('active');
}

function closePopup(id) {
    document.getElementById(id).classList.remove('active');
}

window.onclick = function(event) {
    if (event.target.classList.contains('popup-overlay')) {
        event.target.classList.remove('active');
    }
}

// ================= ٤. ژمێرەری سەردانکەران =================
function updateVisitorCount() {
    let visits = localStorage.getItem('homan_website_visits');
    
    if (visits) {
        visits = parseInt(visits) + 1;
    } else {
        // ئەگەر یەکەم جار بوو، لە سفرەوە دەست پێدەکات و دواتر ١ دەبێت
        visits = 1; 
    }
    
    localStorage.setItem('homan_website_visits', visits);
    
    // پیشاندانی ژمارەکە لەسەر شاشە
    document.getElementById('visitorCount').innerText = visits;
}

// کاتێک پەڕەکە بار دەکرێت، فەنکشنی ژمێرەر جێبەجێ دەبێت
window.onload = function() {
    updateVisitorCount();
}