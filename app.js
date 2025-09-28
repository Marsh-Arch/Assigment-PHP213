// Presentation App JavaScript

class PresentationApp {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 13;
        this.slides = document.querySelectorAll('.slide');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.slideCounter = document.getElementById('slideCounter');
        this.benefitsChart = null;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateSlideCounter();
        this.updateNavigationButtons();
        this.initializeChart();
        
        // Set initial slide
        this.showSlide(1);
    }

    setupEventListeners() {
        // Navigation button events
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'ArrowRight':
                case 'ArrowDown':
                case ' ': // Spacebar
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(1);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides);
                    break;
            }
        });

        // Prevent spacebar from scrolling the page
        window.addEventListener('keydown', (e) => {
            if (e.keyCode === 32 && e.target === document.body) {
                e.preventDefault();
            }
        });
    }

    showSlide(slideNumber) {
        // Hide all slides
        this.slides.forEach((slide, index) => {
            slide.classList.remove('active', 'prev');
            if (index + 1 < slideNumber) {
                slide.classList.add('prev');
            }
        });

        // Show current slide
        const currentSlideElement = document.getElementById(`slide-${slideNumber}`);
        if (currentSlideElement) {
            currentSlideElement.classList.add('active');
        }

        this.currentSlide = slideNumber;
        this.updateSlideCounter();
        this.updateNavigationButtons();

        // Initialize chart when reaching slide 8 (Advantages)
        if (slideNumber === 8 && !this.benefitsChart) {
            setTimeout(() => this.initializeChart(), 100);
        }
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.showSlide(this.currentSlide + 1);
        }
    }

    previousSlide() {
        if (this.currentSlide > 1) {
            this.showSlide(this.currentSlide - 1);
        }
    }

    goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= this.totalSlides) {
            this.showSlide(slideNumber);
        }
    }

    updateSlideCounter() {
        this.slideCounter.textContent = `${this.currentSlide} / ${this.totalSlides}`;
    }

    updateNavigationButtons() {
        this.prevBtn.disabled = this.currentSlide === 1;
        this.nextBtn.disabled = this.currentSlide === this.totalSlides;
    }

    initializeChart() {
        const chartCanvas = document.getElementById('benefitsChart');
        if (!chartCanvas || this.benefitsChart) return;

        const ctx = chartCanvas.getContext('2d');
        
        // Chart data based on the provided statistics
        const chartData = {
            labels: [
                'Smart Pump\nError Reduction',
                'BCMA Error\nReduction',
                'Hospital\nAdoption Rate',
                'Drug Library\nCompliance',
                'Community Pharmacy\nImprovement'
            ],
            datasets: [{
                label: 'Improvement Percentage',
                data: [80, 81, 89.5, 82.9, 99], // 99% represents near 0% errors from 3%
                backgroundColor: [
                    '#1FB8CD',
                    '#FFC185',
                    '#B4413C',
                    '#5D878F',
                    '#DB4545'
                ],
                borderColor: [
                    '#1FB8CD',
                    '#FFC185',
                    '#B4413C',
                    '#5D878F',
                    '#DB4545'
                ],
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false
            }]
        };

        const chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Technology Benefits in Healthcare',
                    font: {
                        size: 18,
                        weight: 'bold'
                    },
                    color: '#21808d',
                    padding: 20
                },
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(33, 128, 141, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#21808d',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            const label = context.label.replace('\n', ' ');
                            return `${label}: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        },
                        color: '#626c71',
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(94, 82, 64, 0.1)'
                    },
                    title: {
                        display: true,
                        text: 'Improvement Percentage (%)',
                        color: '#21808d',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                x: {
                    ticks: {
                        color: '#626c71',
                        font: {
                            size: 11
                        },
                        maxRotation: 45,
                        minRotation: 0
                    },
                    grid: {
                        display: false
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeOutQuart'
            }
        };

        this.benefitsChart = new Chart(ctx, {
            type: 'bar',
            data: chartData,
            options: chartOptions
        });
    }

    // Method to add interactive features to slides
    addSlideInteractivity() {
        // Add hover effects to cards
        const cards = document.querySelectorAll('.tech-card, .application-card, .stat-card, .benefit-item');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-4px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });

        // Add click effects to navigation items
        const navItems = document.querySelectorAll('.nav-btn');
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
        });
    }

    // Method to handle presentation mode
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }

    // Method to get slide information for accessibility
    getSlideInfo(slideNumber) {
        const slideTitles = [
            'Title Slide',
            'Overview of Technologies',
            'Smart Pump Technology & DERS',
            'Barcode Medication Administration (BCMA)',
            'Automated Dispensing Systems',
            'AI Applications in Medication Administration',
            'Practical Applications in Pharmacy Practice',
            'Advantages & Benefits',
            'Limitations & Challenges',
            'Future Perspectives & Innovations',
            'Video Demonstration Recommendations',
            'Discussion Questions',
            'References'
        ];
        
        return {
            number: slideNumber,
            title: slideTitles[slideNumber - 1] || 'Unknown Slide',
            total: this.totalSlides
        };
    }

    // Method to export presentation data (for educational purposes)
    exportPresentationData() {
        const presentationData = {
            title: "Technology, Automation, and AI in Medication Administration",
            currentSlide: this.currentSlide,
            totalSlides: this.totalSlides,
            timestamp: new Date().toISOString(),
            statistics: {
                smartPumpErrorReduction: "80%",
                bcmaErrorReduction: "From 6.3% to 1.2%",
                hospitalAdoption: "89.5% of US hospitals use smart pumps",
                communityPharmacyImprovement: "3% to near 0% error rate"
            }
        };
        
        console.log('Presentation Data:', presentationData);
        return presentationData;
    }
}

// Initialize the presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const app = new PresentationApp();
    
    // Add some additional interactive features
    app.addSlideInteractivity();
    
    // Add fullscreen toggle with F11 or F key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'F11' || (e.key === 'f' && e.ctrlKey)) {
            e.preventDefault();
            app.toggleFullscreen();
        }
    });
    
    // Add smooth transitions for better user experience
    document.body.style.transition = 'all 0.3s ease';
    
    // Console message for presentation controls
    console.log(`
🎯 Presentation Controls:
• Arrow keys or Space: Navigate slides
• Home/End: Jump to first/last slide  
• F11 or Ctrl+F: Toggle fullscreen
• Total slides: ${app.totalSlides}
    `);
    
    // Make app globally accessible for debugging
    window.presentationApp = app;
});