document.addEventListener('DOMContentLoaded', function () {

    /*  NAVBAR */
    const navbar = document.querySelector('.navbar');
    const isInnerPage = document.body.classList.contains('page-inner');

    if (navbar) {

        // BERANDA: transparan → putih saat scroll
        if (!isInnerPage) {
            window.addEventListener('scroll', function () {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                    navbar.style.backgroundColor = '#ffffff';
                } else {
                    navbar.classList.remove('scrolled');
                    navbar.style.backgroundColor = 'transparent';
                }
            });
        }

        // HALAMAN DALAM: putih dari awal
        if (isInnerPage) {
            navbar.style.backgroundColor = '#ffffff';
        }
    }

    /* ================= COUNTER ANIMATION ================= */
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    let animated = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = +counter.dataset.target;
            const count = +counter.innerText;
            const increment = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(animateCounters, 1);
            } else {
                counter.innerText = target;
            }
        });
    }

    if (counters.length) {
        const counterObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animated = true;
                    animateCounters();
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    /* ================= BACK TO TOP ================= */
    const backToTopButton = document.getElementById('backToTop');

    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            backToTopButton.style.display =
                window.pageYOffset > 300 ? 'block' : 'none';
        });

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ================= SMOOTH SCROLL ================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* ================= FORM VALIDATION ================= */
    document.querySelectorAll('.needs-validation').forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });

    /* ================= TOOLTIP & POPOVER ================= */
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
        new bootstrap.Tooltip(el);
    });

    document.querySelectorAll('[data-bs-toggle="popover"]').forEach(el => {
        new bootstrap.Popover(el);
    });

    /* ================= MOBILE MENU CLOSE ================= */
    const navbarCollapse = document.querySelector('.navbar-collapse');
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992 && navbarCollapse) {
                new bootstrap.Collapse(navbarCollapse).hide();
            }
        });
    });

    console.log('✅ Website Prodi SI UMBY - Loaded Successfully!');
});


/* ================= UTILITY FUNCTIONS ================= */
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}



// ===== SIMPLE AUTO-PLAY CAROUSEL =====
function initSimpleAutoPlayCarousel() {
    const carouselElement = document.getElementById('testimoniCarousel');
    if (!carouselElement) return;
    
    // Auto-play dengan interval 5 detik
    const carousel = new bootstrap.Carousel(carouselElement, {
        interval: 5000,
        ride: 'carousel',
        wrap: true,
        pause: 'hover'
    });
    
    // Indicators bisa diklik
    const indicators = carouselElement.querySelectorAll('.carousel-indicators button');
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            carousel.to(index);
        });
    });
    
    // Hover untuk pause
    carouselElement.addEventListener('mouseenter', function() {
        carousel.pause();
    });
    
    carouselElement.addEventListener('mouseleave', function() {
        carousel.cycle();
    });
    
    console.log('✅ Auto-play carousel aktif (5 detik per slide)');
}

document.addEventListener('DOMContentLoaded', initSimpleAutoPlayCarousel);





// Efek hover untuk kotak karir
document.addEventListener('DOMContentLoaded', function() {
    const careerCards = document.querySelectorAll('.career-image-card');
    
    careerCards.forEach(card => {
        // Efek saat hover
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.03)';
            this.style.boxShadow = '0 12px 20px rgba(0, 0, 0, 0.2)';
            
            // Highlight teks
            const title = this.querySelector('.career-title');
            title.style.color = '#fff';
            title.style.textShadow = '0 2px 8px rgba(0, 0, 0, 0.8)';
            
            // Kurangi opacity overlay
            const overlay = this.querySelector('.career-overlay');
            overlay.style.background = 'rgba(0, 0, 0, 0.4)';
        });
        
        // Efek saat mouse keluar
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
            
            const title = this.querySelector('.career-title');
            title.style.color = '#fff';
            title.style.textShadow = '0 2px 4px rgba(0, 0, 0, 0.6)';
            
            const overlay = this.querySelector('.career-overlay');
            overlay.style.background = 'rgba(0, 0, 0, 0.5)';
        });
        
        // Efek klik
        card.addEventListener('click', function() {
            this.style.transform = 'translateY(-4px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-8px) scale(1.03)';
            }, 150);
        });
    });
    
    // Efek saat halaman dimuat - animasi muncul bertahap
    setTimeout(() => {
        careerCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            }, index * 100); // Stagger animation
        });
    }, 300);
});

// Tambahkan style CSS untuk animasi
const style = document.createElement('style');
style.textContent = `
    .career-image-card {
        transition: all 0.3s ease;
        cursor: pointer;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }
    .career-overlay {
        transition: all 0.3s ease;
    }
    .career-title {
        transition: all 0.3s ease;
        font-size: 1.1rem;
    }
    @media (max-width: 768px) {
        .career-title {
            font-size: 1rem;
        }
    }
`;
document.head.appendChild(style);

// JavaScript untuk efek interaktif
document.addEventListener('DOMContentLoaded', function() {
    const careerCards = document.querySelectorAll('.career-image-card');
    
    // Set initial state untuk animasi
    careerCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s ease';
    });
    
    // Animate in dengan delay bertahap
    setTimeout(() => {
        careerCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 300);
    
    // Efek hover
    careerCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.15)';
            
            // Efek pada gambar
            const img = this.querySelector('img');
            img.style.transform = 'scale(1.05)';
            img.style.transition = 'transform 0.5s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
            
            // Reset gambar
            const img = this.querySelector('img');
            img.style.transform = 'scale(1)';
        });
    });
});






document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.getElementById('testimoniCarousel');
    if (carousel) {
        // Set interval untuk auto slide (default Bootstrap adalah 5 detik)
        const testimoniCarousel = new bootstrap.Carousel(carousel, {
            interval: 5000, // 5 detik
            wrap: true,
            pause: 'hover'
        });
        
        // Tambahkan efek transisi
        carousel.addEventListener('slide.bs.carousel', function () {
            const activeItem = this.querySelector('.carousel-item.active');
            if (activeItem) {
                activeItem.style.opacity = '0';
                activeItem.style.transition = 'opacity 0.5s ease';
                
                setTimeout(() => {
                    activeItem.style.opacity = '1';
                }, 50);
            }
        });
    }
});









// ========== AI CHATBOT & DARK MODE ==========
document.addEventListener('DOMContentLoaded', function() {
    // ========== DARK MODE TOGGLE ==========
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    
    // Cek preferensi user
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    
    // Set initial theme
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        enableDarkMode();
    }
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', function() {
            if (this.checked) {
                enableDarkMode();
            } else {
                disableDarkMode();
            }
        });
    }
    
    function enableDarkMode() {
        body.classList.add('dark-mode');
        body.setAttribute('data-theme', 'dark');
        if (darkModeToggle) darkModeToggle.checked = true;
        localStorage.setItem('theme', 'dark');
    }
    
    function disableDarkMode() {
        body.classList.remove('dark-mode');
        body.removeAttribute('data-theme');
        if (darkModeToggle) darkModeToggle.checked = false;
        localStorage.setItem('theme', 'light');
    }
    
    // ========== AI CHATBOT ==========
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotContainer = document.querySelector('.chatbot-container');
    const chatInput = document.getElementById('chatInput');
    const sendButton = document.getElementById('sendMessage');
    const chatMessages = document.getElementById('chatMessages');
    const closeButton = document.querySelector('.btn-close-chatbot');
    
    if (chatbotToggle) {
        // Inisialisasi chat pertama
        setTimeout(() => {
            addMessage(`Halo! 👋 Saya asisten virtual Prodi Sistem Informasi UMBY. Ada yang bisa saya bantu?<br><br>
            <strong>Coba tanyakan:</strong><br>
            • 🗂️ Apa itu Sistem Informasi?<br>
            • 💰 Biaya kuliah berapa?<br>
            • 💼 Apa prospek kerjanya?<br>
            • 📝 Bagaimana cara daftar?<br>
            • 🎓 Akreditasi prodi<br>
            • 📞 Kontak kampus`, 'bot');
        }, 500);
        
        // Toggle Chatbot
        chatbotToggle.addEventListener('click', function() {
            chatbotContainer.classList.toggle('show');
        });
        
        // Close Chatbot
        closeButton.addEventListener('click', function() {
            chatbotContainer.classList.remove('show');
        });
        
        // Send Message on Enter
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        
        // Send Message on Button Click
        sendButton.addEventListener('click', sendMessage);
        
        // Knowledge Base
        const knowledgeBase = {
            "apa itu sistem informasi": "Sistem Informasi adalah program studi yang mempelajari kombinasi teknologi informasi dan bisnis. Kami menghasilkan lulusan yang mampu merancang, mengembangkan, dan mengelola sistem informasi untuk mendukung proses bisnis.",
            "biaya kuliah": "Biaya kuliah S1 Sistem Informasi UMBY: UKT per semester Rp 4.500.000 - Rp 6.500.000. Kunjungi pmb.mercubuana-yogya.ac.id untuk info lengkap.",
            "prospek kerja": "Lulusan SI UMBY bisa bekerja sebagai: System Analyst, Web Developer, Database Administrator, IT Consultant, Data Analyst, UI/UX Designer, Network Administrator, dll.",
            "cara pendaftaran": "Cara daftar: 1. Kunjungi pmb.mercubuana-yogya.ac.id 2. Registrasi online 3. Upload dokumen 4. Tes online 5. Wawancara 6. Pengumuman",
            "akreditasi": "Program Studi Sistem Informasi UMBY terakreditasi BAIK oleh BAN-PT.",
            "kontak": "📞 (0274) 6498212<br>✉️ si@mercubuana-yogya.ac.id<br>📍 Jl. Wates Km. 10, Yogyakarta",
            "fasilitas": "Lab Komputer, Lab Jaringan, Perpustakaan Digital, Ruang Seminar, Free WiFi, Co-working Space.",
            "beasiswa": "Tersedia KIP-Kuliah, Beasiswa Prestasi, Beasiswa Yatim, dan Beasiswa Kerjasama Perusahaan."
        };
        
        function sendMessage() {
            const message = chatInput.value.trim();
            if (!message) return;
            
            // Add user message
            addMessage(message, 'user');
            chatInput.value = '';
            
            // Get AI response
            setTimeout(() => {
                const response = getAIResponse(message.toLowerCase());
                addMessage(response, 'bot');
            }, 800);
        }
        
        function getAIResponse(message) {
            // Check greeting
            if (message.includes('halo') || message.includes('hai') || message.includes('hello')) {
                return "Halo! Ada yang bisa saya bantu tentang Prodi Sistem Informasi UMBY?";
            }
            
            // Check knowledge base
            for (const [key, answer] of Object.entries(knowledgeBase)) {
                if (message.includes(key)) {
                    return answer;
                }
            }
            
            // Fallback
            return "Maaf, saya belum bisa menjawab pertanyaan itu. Silakan hubungi kami langsung di (0274) 6498212 atau email si@mercubuana-yogya.ac.id";
        }
        
        function addMessage(text, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${sender}`;
            
            const time = new Date().toLocaleTimeString('id-ID', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            
            messageDiv.innerHTML = `
                <div class="message-content">${text}</div>
                <small class="message-time">${time}</small>
            `;
            
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }
});