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
        description: "Every beginner musician has had the dream to play the song stuck in their head for hours, but resources to find sheet music is limited. SoundScribe is a tool to help you decipher the notes to any audio file, whether it be a published song or just a tune you heard online.\n\nAfter wanting to play Bollywood songs on guitar for over 8 years, I realized tutorials to some of my favorite songs simply were not available. Many apps with guitar tabs didn't offer a wide enough variety, so I built SoundScribe. SoundScribe uses a custom neural network to clasisfy notes in small time intervals.<br><br>While it isn't the most accurate, many of SoundScribe's limitations come from a small dataset used for training, leading to small discrepencies between the frequency of notes played and notes given.",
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
        description: 'A collaborative platform connecting team members and simplifying project coordination with integrated scheduling and communication tools.',
        bullets: [],
        tools: ['PHP', 'MySQL', 'Google API'],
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
        description: 'A debugging tool for the Jack virtual machine, providing comprehensive stack visualization and memory introspection capabilities.',
        bullets: [],
        tools: ['Python', 'CLI', 'Jack'],
        showLearnMore: true,
        link: 'https://www.nand2tetris.org/'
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
        description: 'A four-legged robotic platform developed in collaboration with advanced locomotion and autonomous control systems.',
        bullets: [],
        tools: ['C++', 'Python', 'Arduino'],
        showLearnMore: true,
        link: 'https://github.com/DPandaman/HackMIT_2026'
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
