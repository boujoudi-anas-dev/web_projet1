
function openModal() {
    const modal = document.getElementById("authModal");
    if (modal) modal.style.display = "block";
}

function closeModal() {
    const modal = document.getElementById("authModal");
    if (modal) modal.style.display = "none";
}

function processRegistration() {
    const email = document.getElementById("userEmail").value;
    const pass = document.getElementById("userPass").value;
    const feedback = document.getElementById("feedback");

    if (!email.includes("@gmail.com") || pass.length < 8) {
        feedback.style.color = "#ff4444";
        feedback.innerHTML = "❌ Erreur: Gmail invalide ou Mot de passe trop court (min 8).";
        return;
    }

    feedback.style.color = "#39ff14";
    feedback.innerHTML = "✅ Un code de vérification a été envoyé à : <br>" + email;

    setTimeout(() => {
        alert("Inscription réussie !");
        closeModal();
    }, 2500);
}

function marquerVendu() {
    const fileInput = document.getElementById('reçu'); 
    
    if (fileInput && fileInput.files.length === 0) {
        alert("Veuillez d'abord télécharger le reçu !");
        return;
    }

    localStorage.setItem('status_pack_1', 'sold');

    alert("Paiement envoyé ! Le compte passera en SOLD.");
    window.location.href = "index.html"; 
}

document.addEventListener("DOMContentLoaded", function() {
    
    if (localStorage.getItem('status_pack_1') === 'sold') {
        
        const allParagraphs = document.querySelectorAll('p');
        allParagraphs.forEach(p => {
            if (p.innerText.includes("Dispo")) {
                p.innerText = "SOLD";
                p.style.color = "#ff0000";
                p.style.fontWeight = "900";
                p.style.textShadow = "0 0 10px #ff0000";
            }
        });
        const buyBtn = document.querySelector('.btn-blue'); 
        if (buyBtn && !buyBtn.onclick) { 
             buyBtn.style.pointerEvents = "none";
             buyBtn.style.opacity = "0.5";
             buyBtn.innerText = "ÉPUISÉ";
        }
    }
});

window.onclick = function(event) {
    const modal = document.getElementById("authModal");
    if (event.target == modal) {
        closeModal();
    }
}