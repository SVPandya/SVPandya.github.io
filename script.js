const nav = document.querySelector('nav');
const NAV_SCROLL_THRESHOLD = 80;

document.querySelectorAll('.marquee-track').forEach(track => {
    const row = track.parentElement;
    const group = track.firstElementChild;
    const groupDuration = 12000;
    const direction = row.id === 'rowOne' ? 'reverse' : 'normal';
    let startTime;
    let previousGroupWidth = 0;

    function fillMarquee() {
        const groupWidth = group.getBoundingClientRect().width;
        if (!groupWidth) return;

        // Leave room for each copy to wrap while fully outside the row.
        const groupCount = 2 + Math.ceil(row.getBoundingClientRect().width / groupWidth);
        if (groupWidth === previousGroupWidth && track.childElementCount === groupCount) return;
        previousGroupWidth = groupWidth;

        while (track.childElementCount < groupCount) {
            const copy = group.cloneNode(true);
            copy.setAttribute('aria-hidden', 'true');
            track.append(copy);
        }

        while (track.childElementCount > groupCount) {
            track.lastElementChild.remove();
        }

        const keyframes = [
            { transform: `translateX(${-groupWidth}px)` },
            { transform: `translateX(${(groupCount - 1) * groupWidth}px)` }
        ];

        // Keep every copy one sequence apart, including copies added on resize.
        startTime ??= document.timeline.currentTime;
        Array.from(track.children).forEach((copy, index) => {
            copy.getAnimations().forEach(animation => animation.cancel());
            const animation = copy.animate(keyframes, {
                duration: groupCount * groupDuration,
                delay: -index * groupDuration,
                iterations: Infinity,
                direction
            });
            animation.startTime = startTime;
        });
    }

    fillMarquee();
    const observer = new ResizeObserver(fillMarquee);
    observer.observe(row);
    observer.observe(group);
});

if (nav) {
    function updateNav() {
        nav.classList.toggle('nav-scrolled', window.scrollY > NAV_SCROLL_THRESHOLD);
    }

    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
    window.addEventListener('pageshow', updateNav);
}


/* Reveal timeline items as they enter the viewport (staggered) */
const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach((el, i) => el.style.setProperty('--delay', `${i * 80}ms`));

const timelineObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.20, rootMargin: '0px 0px -5% 0px' });

timelineItems.forEach(el => timelineObserver.observe(el));

// reveal project table rows as they enter
// select actual table rows inside the project table
const projectRows = document.querySelectorAll('#projectTable tr');

const rowObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.20, rootMargin: '0px 0px -5% 0px' });

projectRows.forEach((el, i) => {
    // stagger each row using the same --delay approach
    el.style.setProperty('--delay', `${i * 80}ms`);
    rowObserver.observe(el);
});

// project cards
const projectData = {
    googleAnsatz: {
        images: ["images/googleAnsatzImages/mainImage.png"],
        title: 'Automated Ansatz Generation Using Neural Networks for Fermi-Hubbard Simulation',
        description: 'Proposed and conducted research on using neural networks to automate quantum circuit design to estimate molecular ground-state energies with VQE at Google Quantum AI.',
        bullets: ['Built a machine learning pipeline to automate quantum circuit generation for Fermi-Hubbard molecular simulations.', 'Mapped molecule geometries from the QM7X dataset to sequences of quantum gates.', 'Estimated ground-state energy for small molecules within a 20% error margin.', 'Presented findings to a 25-person panel of Google software engineers and researchers.'],
        tools: ['VQE', 'Qiskit-Python', 'Quantum Machine Learning'],
        showLearnMore: false,
        link: '#'
    },
    ntfsFile: {
        images: ["images/NTFSFileImages/newMainpage.png"],
        title: 'Resident and Non-Resident File Management in NTFS',
        description: 'Conducted research on the NTFS Master File Table (MFT) to evaluate data recovery and justify differences in resident and non-resident file persistence after user actions on SSDs and HDDs.',
        bullets: [],
        tools: ['Python', 'FTK Imager', 'Windows'],
        showLearnMore: true,
        link: './Projects/WIU_NTFS_FinalPaper.pdf'
    },
    soundscribe: {
        images: ["images/SoundScribeImages/soundscribeMain.png", "images/SoundScribeImages/second.png", "images/SoundScribeImages/third.png", "images/SoundScribeImages/fourth.png"],
        title: 'SoundScribe',
        // description: 'An intelligent audio-to-transcription application leveraging deep learning models to convert speech to text with high accuracy.',
        description: "Beginner musicians often can't find sheet music or tabs for the songs they want to play. SoundScribe takes any audio file, whether a published song or a tune you heard online, and identifies the notes being played.\n\nI built it after years of wanting to play Bollywood songs on guitar without finding tutorials for them. A custom PyTorch neural network classifies notes in short time intervals. Accuracy is currently limited by the size of my training dataset, which can cause small mismatches between the notes played and the notes returned.",
        bullets: [],
        tools: ['Python', 'PyTorch', 'Flask'],
        showLearnMore: true,
        link: 'https://github.com/SVPandya/SoundScribe'
    },
    // strum: {
    //     images: ["images/strumLogo.png"],
    //     title: 'S.T.R.U.M. - Software-Translated Runtime Utility for Music',
    //     description: 'A comprehensive system that translates musical input through software to control hardware instruments in real-time.',
    //     bullets: [],
    //     tools: ['C++', 'Java', 'Arduino'],
    //     showLearnMore: true,
    //     link: '#'
    // },
    teamup: {
        images: ["images/TeamUpImages/mainPic.png", "images/TeamUpImages/createForm.png", "images/TeamUpImages/email.png", "images/TeamUpImages/signUp.png"],
        title: 'TeamUp',
        description: 'A full-stack web app for finding sports partners by time and skill level. Placed top 10 by community voting in the 2025 Google Maps Platform Awards.',
        bullets: [
            'Built a PHP/MySQL RSVP workflow that prevents duplicate sign-ups and sends automated attendance updates via PHPMailer.',
            'Implemented radius-based search by geocoding addresses with the Google Maps API and filtering meetups by distance.'
        ],
        tools: ['PHP', 'MySQL', 'Google API', 'JavaScript'],
        showLearnMore: true,
        link: 'https://github.com/SVPandya/TeamUp'
    },
    blankslate: {
        images: ["images/BlankSlateImages/MainPic.png", "images/BlankSlateImages/second.png", "images/BlankSlateImages/third.png"],
        title: 'BlankSlate',
        description: 'An innovative web application designed to help users discover and plan activities in their local area.',
        bullets: [],
        tools: ['PHP', 'MySQL', 'Google Maps'],
        showLearnMore: true,
        link: 'https://github.com/SVPandya/BlankSlate'
    },
    nandbug: {
        images: ["images/VMStack.png"],
        title: 'Nandbug',
        description: 'A Python CLI debugger and visualizer for the Nand2Tetris VM, plus a Jack-to-VM compiler.',
        bullets: [
            'Supports breakpoints, two-way stepping, stack inspection, memory segment tables, branching, and function calls.',
            'Compiler implements tokenization, symbol tables, and automated VM code generation.'
        ],
        tools: ['Python', 'CLI', 'Nand2Tetris'],
        showLearnMore: false,
        link: '#'
    },
    ravage: {
        images: ["images/ravage.png"],
        title: 'RAVAGE: Quadruped Robot',
        description: 'A four-legged robotic platform developed in collaboration with advanced locomotion and autonomous control systems.',
        bullets: [],
        tools: ['C++', 'Python', 'Arduino'],
        showLearnMore: true,
        link: 'https://dpandaman.github.io/#projects'
    },
    tickle: {
        images: ["images/TickleImages/tickle.png"],
        title: 'Tickle IDE',
        description: 'A browser-based, Scratch-style visual coding IDE for programming Arduino hardware and implementing AI features into block-based coding projects, built at HackMIT 2026.',
        bullets: [
            'Built a JavaScript interpreter that recursively executes a tree of visual blocks, supporting nested loops and conditionals.',
            'Added support for awaiting AI responses, including voice commands, before running dependent blocks.',
            'Integrated live Arduino communication through the Web Serial API with a custom serial console for debugging hardware while programs run.'
        ],
        tools: ['JavaScript', 'React', 'Vite', 'Web Serial API'],
        showLearnMore: true,
        link: 'https://github.com/DPandaman/HackMIT_2026'
    },
    reform: {
        images: ["images/reform.png"],
        title: 'Reform-at.ai',
        description: 'AI-powered Chrome extension to make webpages more accessible by adjusting colors and layouts. Built at Hack to the Future 2026.',
        bullets: ["Built a Chrome extension with controls to change text size, color contrast, and restructure page content.",
            "Utilized Google Gemini through Express.js to reformat original HTML.",
            "Implemented voice control with NVIDIA Parakeet to transcribe spoken requests and displays AI-generated page summaries."
        ],
        tools: ["JavaScript", "NVIDIA Parakeet", "Google Gemini"],
        showLearnMore: true,
        link: 'https://github.com/Harish-Chandar/hacktothefuture'
    },
};
let currentIndex = 0;
let currentImages = [];

function normalizeProjectLink(link) {
    if (!link || link === '#') return '#';

    const trimmed = link.trim();
    if (/^(https?:\/\/|mailto:|tel:|\/\/)/i.test(trimmed)) {
        return trimmed;
    }

    if (trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../')) {
        return trimmed;
    }

    return `https://${trimmed}`;
}

function openModal(projectKey) {
    const data = projectData[projectKey];
    modal.dataset.project = projectKey;

    // text content
    if (data.images.length > 1) {
        document.getElementById("prevBtn").style.visibility = "visible";
        document.getElementById("nextBtn").style.visibility = "visible";
    }
    else {
        document.getElementById("prevBtn").style.visibility = "hidden";
        document.getElementById("nextBtn").style.visibility = "hidden";
    }
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDescription').textContent = data.description;

    const modalLink = document.getElementById('modalLink');
    modalLink.href = normalizeProjectLink(data.link);
    modalLink.style.display = data.showLearnMore !== false && data.link ? 'inline-block' : 'none';

    const bulletsContainer = document.getElementById('modalBullets');
    bulletsContainer.innerHTML = '';
    const bullets = data.bullets || [];
    bulletsContainer.style.display = bullets.length ? 'block' : 'none';
    bullets.forEach(bullet => {
        const item = document.createElement('li');
        item.textContent = bullet;
        bulletsContainer.appendChild(item);
    });

    //show tools
    const toolsContainer = document.getElementById('modalTools');
    toolsContainer.innerHTML = '';
    data.tools.forEach(tool => {
        const tag = document.createElement('span');
        tag.className = 'modal-tool-tag';
        tag.textContent = tool;
        toolsContainer.appendChild(tag);
    });

    // create slideshow
    currentImages = data.image || data.images || [];
    currentIndex = 0;
    updateImage();

    modal.classList.add('active');
}

function updateImage() {
    const img = document.getElementById('modalImg');

    if (currentImages.length > 0) {
        img.src = currentImages[currentIndex];
        img.style.display = 'block';
    } else {
        img.style.display = 'none';
    }
}

document.getElementById('nextBtn').addEventListener('click', () => {
    if (currentImages.length === 0) return;

    currentIndex = (currentIndex + 1) % currentImages.length;
    updateImage();
});

document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentImages.length === 0) return;

    currentIndex =
        (currentIndex - 1 + currentImages.length) % currentImages.length;
    updateImage();
});

// Modal functionality
const modal = document.getElementById('projectModal');
const modalClose = document.querySelector('.modal-close');
const modalBackdrop = document.querySelector('.modal-backdrop');

// Close modal
function closeModal() {
    modal.classList.remove('active');
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});




// Handle project card clicks
document.querySelectorAll('.projDiv').forEach(proj => {
    proj.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(proj.id);
    });
});
