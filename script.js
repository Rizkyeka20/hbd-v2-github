document.addEventListener("DOMContentLoaded", () => {
    
    // --- AMBIL SEMUA ELEMEN UTAMA ---
    const passcodeScreen = document.getElementById("passcode-screen");
    const passcodeInput = document.getElementById("passcode-input");
    const passcodeBtn = document.getElementById("passcode-btn");
    const errorMsg = document.getElementById("error-msg");
    
    const giftScreen = document.getElementById("gift-screen");
    const openGiftBtn = document.getElementById("open-gift-btn");
    const mainScreen = document.getElementById("main-screen");
    const flowerContainer = document.getElementById("falling-flowers-container");

    // Kode Rahasia Utama pembuka web
    const SECRET_CODE = "160805"; 

    // --- LOGIKA BARU: LAYAR PASSCODE KEYPAD ---
    const keys = document.querySelectorAll('.key:not(.action-key)');
    const dots = document.querySelectorAll('.dot');
    const clearBtn = document.getElementById('clear-btn');
    const backspaceBtn = document.getElementById('backspace-btn');
    let enteredCode = "";
    
    // Fungsi untuk memperbarui tampilan titik (dot)
    function updateDots() {
        dots.forEach((dot, index) => {
            if (index < enteredCode.length) {
                dot.classList.add('filled');
            } else {
                dot.classList.remove('filled');
            }
        });
    }

    // Fungsi cek kebenaran sandi
    function checkCode() {
        if (enteredCode.length === SECRET_CODE.length) {
            if (enteredCode === SECRET_CODE) {
                // Berhasil
                passcodeScreen.style.opacity = "0";
                setTimeout(() => {
                    passcodeScreen.style.visibility = "hidden";
                    giftScreen.classList.remove("hidden");
                    giftScreen.style.opacity = "1";
                }, 500);
            } else {
                // Salah
                errorMsg.classList.remove("error-hidden");
                enteredCode = ""; // Reset kodenya
                
                setTimeout(() => {
                    updateDots(); // Hilangkan warna titik
                }, 200);

                setTimeout(() => {
                    errorMsg.classList.add("error-hidden");
                }, 2500);
            }
        }
    }

    // Menambahkan aksi klik pada setiap tombol angka
    keys.forEach(key => {
        key.addEventListener('click', () => {
            if (enteredCode.length < SECRET_CODE.length) {
                enteredCode += key.innerText;
                updateDots();
                checkCode();
            }
        });
    });

    // Tombol X (Hapus Semua)
    clearBtn.addEventListener('click', () => {
        enteredCode = "";
        updateDots();
    });

    // Tombol ⌫ (Hapus Satu Angka)
    backspaceBtn.addEventListener('click', () => {
        enteredCode = enteredCode.slice(0, -1);
        updateDots();
    });
    // --- LOGIKA BUKA KADO UTAMA ---
    openGiftBtn.addEventListener("click", () => {
        giftScreen.classList.add("hidden");
        mainScreen.classList.remove("hidden-main");
        
        // Pemicu ornamen kelopak bunga berjatuhan permanen
        mulaiBungaBerguguran();

        // Putar musik secara otomatis saat kado dibuka
        audio.play().catch(err => console.log("Autoplay dicegah oleh browser:", err));
        
        // Ubah ikon tombol play menjadi pause dan putar animasi piringan hitam
        playBtn.innerText = "⏸";
        albumArt.style.animationPlayState = "running";
    });

    // --- ANIMASI KELOPAK BUNGA BERGUGURAN ---
    function mulaiBungaBerguguran() {
        const emojis = ["🌸", "🌼", "💖", "🤍", "🌻"];
        
        setInterval(() => {
            const petal = document.createElement("div");
            petal.classList.add("flower-petal");
            
            petal.style.left = Math.random() * 100 + "vw";
            petal.style.fontSize = Math.random() * 0.7 + 0.8 + "rem";
            petal.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            
            const duration = Math.random() * 3 + 4; 
            petal.style.animationDuration = duration + "s";
            
            flowerContainer.appendChild(petal);
            
            setTimeout(() => {
                petal.remove();
            }, duration * 1000);
        }, 300);
    }

    // --- REVISI BARU LOGIKA FITUR 1: DIGITAL BOUQUET ---
    const flowerItems = document.querySelectorAll(".flower-item");
    const msgBox = document.getElementById("bouquet-msg-box");
    const msgText = document.getElementById("bouquet-msg-text");

    flowerItems.forEach(flower => {
        flower.addEventListener("click", (e) => {
            // Pasang class agar bunga berpindah masuk menancap ke dalam vas
            flower.classList.add("planted");
            
            // Trigger ledakan partikel cinta melingkar dari bunga yang ditekan
            buatEfekLedakanPartikel(e.clientX, e.clientY);

            // Munculkan teks pesan rahasia bunga dengan efek geser naik
            const secretMessage = flower.getAttribute("data-msg");
            
            msgBox.classList.remove("bouquet-msg-show");
            msgBox.classList.add("bouquet-msg-hidden");

            setTimeout(() => {
                msgText.innerText = secretMessage;
                msgBox.classList.remove("bouquet-msg-hidden");
                msgBox.classList.add("bouquet-msg-show");
            }, 200);
        });
    });

    // Fungsi Sistem Pembuat Partikel Efek Klik Bunga
    function buatEfekLedakanPartikel(x, y) {
        const partikelEmojis = ["💖", "✨", "🌸", "🤍"];
        for(let i=0; i<12; i++) {
            const p = document.createElement("div");
            p.classList.add("burst-particle");
            p.innerText = partikelEmojis[Math.floor(Math.random() * partikelEmojis.length)];
            p.style.left = x + "px";
            p.style.top = y + "px";
            p.style.fontSize = "1rem";
            
            // Hitung sudut ledakan lingkaran acak
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 60 + 40;
            const mx = Math.cos(angle) * distance + "px";
            const my = Math.sin(angle) * distance + "px";
            
            p.style.setProperty('--mx', mx);
            p.style.setProperty('--my', my);
            p.style.animation = "burst 0.6s ease-out forwards";
            
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 600);
        }
    }

    // --- LOGIKA MUSIK SPECIAL PLAYLIST ---
    const audio = document.getElementById("bg-music");
    const playBtn = document.getElementById("play-btn");
    const progressContainer = document.getElementById("progress-container");
    const progressBar = document.getElementById("progress-bar");
    const currentTimeEl = document.getElementById("current-time");
    const durationTimeEl = document.getElementById("total-duration");
    const albumArt = document.querySelector(".album-art");

    function togglePlay() {
        if (audio.paused) {
            audio.play().catch(err => console.log("Perlu interaksi browser terlebih dahulu."));
            playBtn.innerText = "⏸";
            albumArt.style.animationPlayState = "running";
        } else {
            audio.pause();
            playBtn.innerText = "▶";
            albumArt.style.animationPlayState = "paused";
        }
    }

    playBtn.addEventListener("click", togglePlay);

    audio.addEventListener("timeupdate", (e) => {
        const { duration, currentTime } = e.srcElement;
        if (duration) {
            const progressPercent = (currentTime / duration) * 100;
            progressBar.style.width = `${progressPercent}%`;

            let currentMinutes = Math.floor(currentTime / 60);
            let currentSeconds = Math.floor(currentTime % 60);
            if (currentSeconds < 10) currentSeconds = `0${currentSeconds}`;
            currentTimeEl.innerText = `${currentMinutes}:${currentSeconds}`;

            let durationMinutes = Math.floor(duration / 60);
            let durationSeconds = Math.floor(duration % 60);
            if (durationSeconds < 10) durationSeconds = `0${durationSeconds}`;
            durationTimeEl.innerText = `${durationMinutes}:${durationSeconds}`;
        }
    });

    progressContainer.addEventListener("click", (e) => {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        if (duration) {
            audio.currentTime = (clickX / width) * duration;
        }
    });

    audio.addEventListener("loadedmetadata", () => {
        let durationMinutes = Math.floor(audio.duration / 60);
        let durationSeconds = Math.floor(audio.duration % 60);
        if (durationSeconds < 10) durationSeconds = `0${durationSeconds}`;
        durationTimeEl.innerText = `${durationMinutes}:${durationSeconds}`;
    });

    // --- LOGIKA FITUR SHAKE THE JAR ---
    const jarBtn = document.getElementById("jar-btn");
    const noteModal = document.getElementById("note-modal");
    const noteText = document.getElementById("note-text");
    const closeNoteBtn = document.getElementById("close-note-btn");

    const jarMessages = [
        "I hope your day is as bright and beautiful as your smile! ☀️",
        "You are loved more than you will ever know, Nishrina. 🤍",
        "Sending you a giant, warm virtual hug right now! 🤗✨",
        "May this new chapter bring you endless laughter and pure joy. 🎉",
        "You make the world a much better place just by being in it. ⭐",
        "I am so incredibly grateful to have you walking by my side. 🌸",
        "Don't forget to eat an extra big slice of cake today! 🎂"
    ];

    jarBtn.addEventListener("click", () => {
        jarBtn.classList.add("shake-animation");

        setTimeout(() => {
            jarBtn.classList.remove("shake-animation");
            const randomMsg = jarMessages[Math.floor(Math.random() * jarMessages.length)];
            noteText.innerText = randomMsg;
            noteModal.classList.remove("hidden-note");
        }, 500);
    });

    closeNoteBtn.addEventListener("click", () => noteModal.classList.add("hidden-note"));
    noteModal.addEventListener("click", (e) => {
        if (e.target === noteModal) noteModal.classList.add("hidden-note");
    });

    // --- LOGIKA SCROLL REVEAL ANIMATION ---
    const revealElements = document.querySelectorAll(".scroll-reveal");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.15 
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
// --- LOGIKA FITUR 3: PHOTO MEMORIES VERTIKAL ACCORDION ---
 // Integrasi klik kartu polaroid ke modal zoom foto
const polaroidStickyCards = document.querySelectorAll('.polaroid-card-sticky');
const photoModal = document.getElementById('photo-modal');
const enlargedImg = document.getElementById('enlarged-img');

polaroidStickyCards.forEach(card => {
    card.addEventListener('click', () => {
        const img = card.querySelector('.polaroid-img');
        if (img && photoModal && enlargedImg) {
            enlargedImg.src = img.src;
            photoModal.classList.remove('hidden-modal');
        }
    });
});
});

// --- LOGIKA CLICK ZOOM UNTUK CARD POLAROID ---
    const photoModal = document.getElementById('photo-modal');
    const enlargedImg = document.getElementById('enlarged-img');
    const closePhotoBtn = document.getElementById('close-photo-btn');
    const polaroidCards = document.querySelectorAll('.polaroid-card');

    polaroidCards.forEach(card => {
        card.addEventListener('click', () => {
            const img = card.querySelector('.chat-screenshot');
            if (img) {
                enlargedImg.src = img.src;
                photoModal.classList.remove('hidden-modal');
            }
        });
    });

    if (closePhotoBtn) {
        closePhotoBtn.addEventListener('click', () => {
            photoModal.classList.add('hidden-modal');
        });
    }

    if (photoModal) {
        photoModal.addEventListener('click', (e) => {
            if (e.target === photoModal) {
                photoModal.classList.add('hidden-modal');
            }
        });
    }

    // Menutup foto saat tombol X ditekan
    closePhotoBtn.addEventListener('click', () => {
        photoModal.classList.add('hidden-modal');
    });

    // Menutup foto saat area gelap di luar foto ditekan
    photoModal.addEventListener('click', (e) => {
        if (e.target === photoModal) {
            photoModal.classList.add('hidden-modal');
        }
    });
    // --- LOGIKA EFEK SKEW (MIRING DINAMIS) SAAT SCROLL SAMPLING ---
    const velocityContainer = document.querySelector('.velocity-container');
    let isScrollingTimer;
    let lastScrollLeft = 0;

    if (velocityContainer) {
        velocityContainer.addEventListener('scroll', () => {
            const currentScrollLeft = velocityContainer.scrollLeft;
            const delta = currentScrollLeft - lastScrollLeft;
            lastScrollLeft = currentScrollLeft;

            // Hitung sudut kemiringan berdasarkan kecepatan geser (delta)
            // Nilai 0.12 menentukan sensitivitas miring, dipatok maksimal 12 derajat
            let skew = Math.max(-12, Math.min(12, delta * 0.12));

            // Terapkan efek miring (skewX) ke setiap foto
            document.querySelectorAll('.chat-screenshot').forEach(photo => {
                photo.style.transform = `skewX(${skew}deg) scale(${1 - Math.abs(skew) * 0.008})`;
            });

            // Begitu geseran jari berhenti, kembalikan posisi foto ke lurus semula
            window.clearTimeout(isScrollingTimer);
            isScrollingTimer = setTimeout(() => {
                document.querySelectorAll('.chat-screenshot').forEach(photo => {
                    photo.style.transform = 'skewX(0deg) scale(1)';
                });
            }, 120);
        });
    }