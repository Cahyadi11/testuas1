// Inisialisasi ketika halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Toggle menu mobile
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Tutup menu mobile ketika link diklik
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            
            // Set active link
            document.querySelectorAll('.nav-link').forEach(item => {
                item.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // Tab media
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update tab button
            tabBtns.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
            
            // Update tab content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId + 'Tab') {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Data untuk karya dan project (static)
    const karyaData = [
        {
            title: "Website E-Commerce",
            desc: "Website toko online dengan fitur keranjang belanja dan pembayaran digital. Dibuat menggunakan HTML, CSS, dan JavaScript.",
            img: "https://picsum.photos/400/300?random=1"
        },
        {
            title: "Sistem Informasi Akademik",
            desc: "Aplikasi web untuk mengelola data mahasiswa, nilai, dan jadwal perkuliahan. Menggunakan PHP dan MySQL.",
            img: "https://picsum.photos/400/300?random=2"
        },
        {
            title: "Aplikasi Mobile To-Do List",
            desc: "Aplikasi daftar tugas dengan notifikasi dan pengingat deadline. Dibuat dengan React Native.",
            img: "https://picsum.photos/400/300?random=3"
        },
        {
            title: "Website Portofolio Pribadi",
            desc: "Website portofolio untuk menampilkan karya dan kemampuan. Responsif dan modern design.",
            img: "https://picsum.photos/400/300?random=4"
        },
        {
            title: "Sistem Pendaftaran Online",
            desc: "Sistem untuk pendaftaran seminar dan workshop online dengan fitur pembayaran.",
            img: "https://picsum.photos/400/300?random=5"
        },
        {
            title: "Aplikasi Kalkulator Ilmiah",
            desc: "Aplikasi kalkulator dengan berbagai fungsi matematika dan statistik.",
            img: "https://picsum.photos/400/300?random=6"
        }
    ];
    
    // Data untuk foto (static)
    const fotoData = [
        {
            title: "Presentasi Tugas Akhir",
            img: "https://picsum.photos/400/300?random=7"
        },
        {
            title: "Workshop Pemrograman Web",
            img: "https://picsum.photos/400/300?random=8"
        },
        {
            title: "Kunjungan Industri",
            img: "https://picsum.photos/400/300?random=9"
        },
        {
            title: "Seminar Teknologi Informasi",
            img: "https://picsum.photos/400/300?random=10"
        },
        {
            title: "Praktikum Basis Data",
            img: "https://picsum.photos/400/300?random=11"
        },
        {
            title: "Kegiatan Kampus",
            img: "https://picsum.photos/400/300?random=12"
        }
    ];
    
    // Data untuk video (static)
    const videoData = [
        {
            title: "Demo Project E-Commerce",
            url: "https://www.youtube.com/embed/dQw4w9WgXcQ"
        },
        {
            title: "Tutorial Pemrograman Web",
            url: "https://www.youtube.com/embed/9YffrCViTVk"
        },
        {
            title: "Presentasi Sistem Informasi",
            url: "https://www.youtube.com/embed/jNQXAC9IVRw"
        },
        {
            title: "Demo Aplikasi Mobile",
            url: "https://www.youtube.com/embed/LDU_Txk06tM"
        },
        {
            title: "Tutorial Basis Data",
            url: "https://www.youtube.com/embed/HXV3zeQKqGY"
        },
        {
            title: "Pengenalan UI/UX Design",
            url: "https://www.youtube.com/embed/c9Wg6Cb_YlU"
        }
    ];
    
    // Load data karya ke halaman
    const karyaGrid = document.getElementById('karyaGrid');
    
    function loadKaryaData() {
        karyaGrid.innerHTML = '';
        
        karyaData.forEach(karya => {
            const karyaItem = document.createElement('div');
            karyaItem.className = 'karya-item';
            karyaItem.innerHTML = `
                <img src="${karya.img}" alt="${karya.title}" class="karya-img">
                <div class="karya-content">
                    <h3>${karya.title}</h3>
                    <p>${karya.desc}</p>
                </div>
            `;
            karyaGrid.appendChild(karyaItem);
        });
    }
    
    // Load data foto ke halaman
    const fotoGrid = document.getElementById('fotoGrid');
    
    function loadFotoData() {
        fotoGrid.innerHTML = '';
        
        fotoData.forEach(foto => {
            const fotoItem = document.createElement('div');
            fotoItem.className = 'media-item';
            fotoItem.innerHTML = `
                <img src="${foto.img}" alt="${foto.title}" class="media-img">
                <div class="media-content">
                    <h4>${foto.title}</h4>
                </div>
            `;
            fotoGrid.appendChild(fotoItem);
        });
    }
    
    // Load data video ke halaman
    const videoGrid = document.getElementById('videoGrid');
    
    function loadVideoData() {
        videoGrid.innerHTML = '';
        
        videoData.forEach(video => {
            const videoItem = document.createElement('div');
            videoItem.className = 'media-item';
            videoItem.innerHTML = `
                <div class="video-container">
                    <iframe src="${video.url}" allowfullscreen></iframe>
                </div>
                <div class="media-content">
                    <h4>${video.title}</h4>
                </div>
            `;
            videoGrid.appendChild(videoItem);
        });
    }
    
    // Form kontak (hanya contoh)
    const messageForm = document.getElementById('messageForm');
    
    messageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Tampilkan notifikasi
        alert('Terima kasih! Pesan Anda telah dikirim. (Catatan: Form ini hanya contoh, data tidak benar-benar dikirim)');
        
        // Reset form
        messageForm.reset();
    });
    
    // Scroll ke section yang sesuai dengan hash URL
    function scrollToSection() {
        if (window.location.hash) {
            const targetId = window.location.hash.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                setTimeout(() => {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }, 100);
            }
        }
    }
    
    // Panggil fungsi scroll saat halaman dimuat
    scrollToSection();
    
    // Tangani perubahan hash URL
    window.addEventListener('hashchange', scrollToSection);
    
    // Inisialisasi data
    loadKaryaData();
    loadFotoData();
    loadVideoData();
});