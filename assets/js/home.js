function setMode(mode, fromPopstate) {
    var body = document.body;
    var agentContent = document.querySelector('.hero-agent-content');
    var humanContent = document.querySelector('.hero-human-content');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (mode === 'agent') {
        body.classList.add('agent-mode');
        agentContent.style.opacity = '0';
        requestAnimationFrame(function() {
            requestAnimationFrame(function() {
                agentContent.style.opacity = '1';
            });
        });
        if (!fromPopstate) history.pushState({ mode: 'agent' }, '', '#agent');
    } else {
        body.classList.remove('agent-mode');
        humanContent.style.opacity = '0';
        requestAnimationFrame(function() {
            requestAnimationFrame(function() {
                humanContent.style.opacity = '1';
            });
        });
        if (!fromPopstate) history.pushState({ mode: 'human' }, '', window.location.pathname);
    }
}

window.addEventListener('popstate', function() {
    if (window.location.hash === '#agent') {
        setMode('agent', true);
    } else if (document.body.classList.contains('agent-mode')) {
        setMode('human', true);
    }
});

if (window.location.hash === '#agent') {
    document.body.classList.add('agent-mode');
}

document.querySelectorAll('.toggle-opt').forEach(function(button) {
    button.addEventListener('click', function() {
        setMode(button.dataset.mode);
    });
});

document.querySelector('.wordmark').addEventListener('click', function(e) {
    if (document.body.classList.contains('agent-mode')) {
        e.preventDefault();
        setMode('human');
    }
});

(function initHeroTimePresets() {
    const presetOrder = ['auto', 'dawn', 'day', 'dusk', 'night'];
    const presetLabels = {
        auto: 'Auto',
        dawn: 'Dawn',
        day: 'Day',
        dusk: 'Dusk',
        night: 'Night'
    };
    const storageKey = 'amityHeroTimePreset';
    const buttons = Array.prototype.slice.call(document.querySelectorAll('.nav-time-btn'));
    const currentLabel = document.querySelector('.nav-time-current');
    const picker = document.querySelector('.nav-time-picker');
    const trigger = document.getElementById('nav-time-trigger');
    const sfHourFormatter = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        hour12: false,
        timeZone: 'America/Los_Angeles'
    });

    if (!buttons.length || !picker || !trigger) return;

    function setMenuOpen(isOpen) {
        picker.classList.toggle('is-open', isOpen);
        trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    function getSanFranciscoHour() {
        const hourText = sfHourFormatter.format(new Date());
        const hour = parseInt(hourText, 10);
        if (Number.isNaN(hour)) return new Date().getHours();
        return hour;
    }

    function getAutoPresetByHour() {
        const hour = getSanFranciscoHour();
        if (hour >= 5 && hour < 8) return 'dawn';
        if (hour >= 8 && hour < 17) return 'day';
        if (hour >= 17 && hour < 20) return 'dusk';
        return 'night';
    }

    function normalizePreset(preset) {
        if (presetOrder.indexOf(preset) === -1) return 'auto';
        return preset;
    }

    function setActivePreset(preset) {
        const selectedPreset = normalizePreset(preset);
        const effectivePreset = selectedPreset === 'auto' ? getAutoPresetByHour() : selectedPreset;

        document.body.dataset.heroTimeMode = selectedPreset;
        document.body.dataset.heroTime = effectivePreset;

        buttons.forEach(function(button) {
            const isActive = button.dataset.heroTime === selectedPreset;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        if (currentLabel) {
            currentLabel.textContent = selectedPreset === 'auto'
                ? 'Auto (' + presetLabels[effectivePreset] + ')'
                : presetLabels[selectedPreset];
        }
    }

    function persistPreset(preset) {
        try {
            window.localStorage.setItem(storageKey, preset);
        } catch (error) {
            // Ignore storage failures in private browsing modes.
        }
    }

    function getPersistedPreset() {
        try {
            return window.localStorage.getItem(storageKey);
        } catch (error) {
            return null;
        }
    }

    buttons.forEach(function(button) {
        button.addEventListener('click', function() {
            const preset = normalizePreset(button.dataset.heroTime || 'auto');
            setActivePreset(preset);
            persistPreset(preset);
            setMenuOpen(false);
        });
    });

    trigger.addEventListener('click', function(event) {
        event.stopPropagation();
        setMenuOpen(!picker.classList.contains('is-open'));
    });

    document.addEventListener('click', function(event) {
        if (!picker.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            setMenuOpen(false);
        }
    });

    const initialPreset = normalizePreset(getPersistedPreset() || 'auto');
    setActivePreset(initialPreset);
    setMenuOpen(false);

    window.setInterval(function() {
        if ((document.body.dataset.heroTimeMode || 'auto') === 'auto') {
            setActivePreset('auto');
        }
    }, 60000);
})();

// Save original portfolio layout on load
const companyList = document.querySelector('.company-list');
const originalPortfolioHTML = companyList.innerHTML;

function toggleMore() {
    const more = document.getElementById('more-companies');
    const btn = document.getElementById('show-more-btn');

    if (more.classList.contains('visible')) {
        // Collapse: restore original featured layout
        companyList.innerHTML = originalPortfolioHTML;
        btn.textContent = 'Show more';
    } else {
        // Expand: keep featured 8 in place, sort the rest alphabetically
        const moreCompanies = Array.from(more.children);
        moreCompanies.sort((a, b) => {
            const nameA = a.querySelector('.company-name').textContent.trim().toLowerCase();
            const nameB = b.querySelector('.company-name').textContent.trim().toLowerCase();
            return nameA.localeCompare(nameB);
        });
        moreCompanies.forEach(c => companyList.insertBefore(c, more));
        more.classList.add('visible');
        more.style.display = 'none';
        btn.textContent = 'Show fewer';
    }
}

document.getElementById('show-more-btn').addEventListener('click', toggleMore);

// GENERATED: home-member-data:start
const homeMemberData = {
    "cj": {
        "name": "CJ Reim",
        "title": "Managing Partner",
        "origin": "San Francisco, CA",
        "photo": "assets/images/reim.jpeg",
        "bio": "CJ co-founded Amity in 2016 to partner with the world's best technology companies. He dedicates his time and expertise to helping entrepreneurs at the forefront of the AI transformation develop and scale their businesses. CJ currently serves on the boards of Borderless Labs, Ditto, Isara, OurFirm.ai, Stationwise, and Yaxle, in addition to managing the firm's holdings in Carta, OpenEvidence, Talkdesk, and xAI (acq. by SpaceX), among others. He notably led the firm's partnership with MaintainX from seed through its acquisition by Autodesk in 2026.\n\nCJ was recognized by AngelList as the top-performing investor in its dataset for his work prior to Amity's first fund. CJ also has over a decade of experience in the digital asset ecosystem and was a participant in Ethereum's original genesis block.\n\nBefore founding Amity, CJ served as a Vice President at Highland Capital Partners in Palo Alto, backing technology companies across every stage of growth. A graduate of the Honors Program at Boston College's Carroll School of Management, he is originally from Minnesota, where he met his high school sweetheart—now his wife. Today, they call the San Francisco Bay Area home with their two kids.",
        "education": "B.S. in Management with concentrations in Finance and Information Systems, Boston College",
        "boards": [
            "Avochato",
            "Borderless Labs",
            "Carta",
            "Ditto",
            "Isara",
            "Lucenia",
            "MaintainX",
            "Nito",
            "OpenEvidence",
            "OurFirm.ai",
            "Stationwise",
            "Talkdesk",
            "xAI",
            "Yaxle"
        ],
        "bookRecommendation": "A Message to Garcia by Elbert Hubbard",
        "firstJob": "Caddie",
        "hiddenTalent": "Spearfishing",
        "linkedin": "https://www.linkedin.com/in/cjreim/",
        "twitter": "https://x.com/CJ_Reim"
    },
    "patrick": {
        "name": "Patrick Yang",
        "title": "Partner",
        "origin": "San Francisco, CA",
        "photo": "assets/images/yang.jpeg",
        "bio": "Patrick co-founded Amity in 2016 and strives to be the most important board partner to deeply curious, high-taste founders who lead with agency and intent. He currently serves on the boards of American Advanced Materials, Arketa, ControlRooms.ai, Sully.ai, and Usage.ai, and manages the firm's holdings in CaptivateIQ and Tilly Therapy. He previously served on the boards of Evisort, Vowel, and MoQuality prior to their acquisitions by Workday, Zapier, and Snap.\n\nBefore Amity, Patrick was a Vice President at Highland Capital Partners, an $8B+ AUM global venture firm. He backed nuTonomy, an early pioneer in autonomous vehicle technology, which Aptiv acquired for $500M. He was also a participant in the original genesis block of Ethereum. Earlier, Patrick worked at Bloom Energy, based out of their NASA Ames Research Center office, and as an investment banker at Morgan Stanley in their Menlo Park technology group.",
        "education": "B.S. in Business Administration with Engineering Leadership concentration, UC Berkeley",
        "boards": [
            "American Advanced Materials",
            "Arketa",
            "CaptivateIQ",
            "Controlrooms.ai",
            "Evisort",
            "Sully.ai",
            "Tilly",
            "Usage AI"
        ],
        "interests": "Tennis, apres-ski, Golden State Warriors",
        "community": "Board member of Advancing Women in Tech",
        "bookRecommendation": "Insanely Simple by Ken Segall",
        "linkedin": "https://www.linkedin.com/in/patrick-z-yang/"
    },
    "andy": {
        "name": "Andy Bromberg",
        "title": "Partner",
        "origin": "Newport Beach, CA",
        "photo": "assets/images/bromberg.jpg",
        "bio": "Andy joined Amity Ventures in September 2024 after more than a decade of founding and serving as CEO of venture-backed companies. He brings this operating experience and his engineering background to bear when helping founders build their businesses. He loves getting in the weeds and helping the Amity portfolio with problems big or small.",
        "education": "Mathematics and Computer Science, Stanford University, where he co-founded the Stanford Bitcoin Group before dropping out to found Sidewire.",
        "careerHighlights": [
            "Co-founded and served as founding CEO of CoinList, a digital asset platform that has facilitated token sales for major projects including Solana, Filecoin, Near, and Flow. Last valued at $1.5 billion.",
            "Co-founded and served as CEO of Eco, building stablecoin liquidity infrastructure. Eco has raised over $90 million from leading investors including a16z Crypto, L Catterton, Activant Capital, Founders Fund, Lightspeed Venture Partners, and Pantera Capital.",
            "Co-founded and served as CEO of Sidewire, a conversation platform that delivered expert analysis on current events.",
            "Founding board member of FreeWorld, a non-profit seeking to end generational poverty and recidivism by providing access to living-wage jobs for people with criminal histories.",
            "Co-founder of Lightwork Home Health, a home health assessment company, and interface0, an LLM interface for power users & teams."
        ],
        "boards": [
            "Isara",
            "Lucenia"
        ],
        "firstJob": "Ice cream scooper",
        "favoriteMeal": "Ribeye",
        "interests": "Tinkering of all types",
        "bookRecommendation": "Seeing that Frees by Rob Burbea",
        "linkedin": "https://www.linkedin.com/in/andybromberg/",
        "twitter": "https://x.com/andy_bromberg",
        "website": "https://andybromberg.com"
    },
    "andy-ravreby": {
        "name": "Andy Ravreby",
        "title": "Partner",
        "origin": "San Francisco, CA",
        "photo": "assets/images/ravreby.jpeg",
        "bio": "For the past 15 years, Andy has partnered with founders as both an investor and operator across AI, SaaS, and developer tools.\n\nMost recently, he led Finance at EvenUp, an AI-native legal tech company, where he helped pioneer the \"sell work, not software\" model — delivering the legal outputs themselves rather than copilots for attorneys. During his tenure, he guided the company through hypergrowth from Series A to Series E, raising over $400M from Bessemer, Lightspeed, and Bain Capital.\n\nAndy began his investment career at Citadel Global Equities, covering public technology companies. He later joined Square, contributing through its IPO, before moving into early-stage venture. In 2018, he became the first member of Amity's investment team, helping raise, deploy, and support Amity Ventures I.\n\nAndy lives in Moraga, CA with his wife and two children.",
        "education": "Business Administration, UC Berkeley. MBA, The Wharton School.",
        "boards": [
            "Avochato",
            "CaptivateIQ",
            "Evisort",
            "MaintainX",
            "Vowel",
            "xFigura"
        ],
        "bookRecommendation": "The Outsiders by William Thorndike",
        "firstJob": "Retail shoe sales",
        "favoriteMeal": "Justin Burrito from Pavlos Tacos",
        "linkedin": "https://www.linkedin.com/in/andyrav/",
        "twitter": "https://x.com/aravreby"
    },
    "nick": {
        "name": "Nick Rabjohn",
        "title": "Investor",
        "origin": "San Francisco, CA",
        "photo": "assets/images/rabjohn.jpeg",
        "bio": "Nick joined Amity Ventures full-time after interning on the investment team, where he focuses on sourcing and diligence across the firm's early-stage portfolio.\n\nAt Boston College, Nick studied Finance, Entrepreneurship, and Philosophy. He led the SSC Venture Studio, the university's student-run venture fund, and co-directed Entrepreneurs for Social Impact.",
        "education": "B.S. in Management with concentrations in Finance and Entrepreneurship, B.A. in Philosophy, Boston College",
        "interests": "Screenwriting and Triathlons",
        "bookRecommendation": "What I Talk About When I Talk About Running by Haruki Murakami",
        "firstJob": "In-N-Out Cashier",
        "linkedin": "https://www.linkedin.com/in/nickrabjohn/",
        "twitter": "https://x.com/Nick_Rabjohn"
    },
    "peter": {
        "name": "Peter Bell",
        "title": "Senior Advisor",
        "origin": "Boston, MA",
        "photo": "assets/images/bell.jpg",
        "bio": "Peter Bell partners with entrepreneurs to build companies of consequence. A seasoned venture capitalist and former operator, Peter serves as a Senior Advisor at San Francisco-based Amity Ventures and actively supports SSC Venture Partners, a firm dedicated to backing the Boston College innovation ecosystem.\n\nPeter's career is defined by identifying and backing entrepreneurs at the forefront of paradigm shifts. After beginning his career at Price Waterhouse, he joined EMC Corporation in its early stages, relocating to Silicon Valley in 1987 to help establish the company's presence during the rise of enterprise computing. In 1998, he co-founded StorageNetworks, a pioneer in cloud computing, leading the company through its IPO as CEO in 2000.\n\nIn 2006, Peter joined Highland Capital Partners, eventually serving as Managing General Partner of the $4B global firm. Today, his investment focus targets sectors transforming how we live and work, including Artificial Intelligence, Space Tech, Cybersecurity, and Digital Health. He currently serves on the boards of Accelevents, Causely, and Prompt Health, and previously served on the board of Apex Technology Acquisition Corp during its $2B merger with AvePoint (Nasdaq: AVPT).\n\nA committed educator and mentor, Peter has served on the faculty at both the MIT Sloan School of Management and the Carroll School of Management at Boston College. He is a Trustee Associate at Boston College and an Entrepreneur in Residence at BC's Shea Center for Entrepreneurship.",
        "education": "B.S., Boston College. MBA, Harvard Business School. Honorary Doctorate, Babson College.",
        "boards": [
            "Accelevents",
            "Causely",
            "Column",
            "Edge Delta",
            "Prompt Health",
            "Qumulo",
            "Snyk",
            "Socure"
        ],
        "interests": "All things Boston College, Red Sox, Patriots, Celtics, and Bruins",
        "firstJob": "New York State Highway Department",
        "hiddenTalent": "Won college airband competition performing a Billy Idol song",
        "bookRecommendation": "Theo of Golden by Allen Levi",
        "linkedin": "https://www.linkedin.com/in/peterwbell/",
        "twitter": "https://twitter.com/peterwbell"
    },
    "jason": {
        "name": "Jason Wong",
        "title": "Director of Finance & Operations",
        "origin": "San Francisco, CA",
        "photo": "assets/images/wong.jpg",
        "bio": "Jason oversees financial reporting to investors, budgeting, cash management, and partnership agreement compliance at Amity Ventures.",
        "education": "B.S. in Economics, University of California, Santa Cruz. CPA licensed in California.",
        "previousRole": "VP of Finance and Fund Operations at FundersClub. Tax Manager at Frank, Rimerman + Co. LLP, working with technology startups, venture capital firms, and entrepreneurs.",
        "interests": "Giants, Niners, Warriors. Hawaii and tropical destinations.",
        "firstJob": "Lifeguard and swim instructor",
        "bookRecommendation": "Atomic Habits by James Clear",
        "linkedin": "https://www.linkedin.com/in/jason-b-wong-433b8911/"
    },
    "christina": {
        "name": "Christina Dong",
        "title": "Executive Administrator",
        "origin": "San Francisco, CA",
        "photo": "assets/images/dong.jpg",
        "bio": "Christina manages executive support, administration, and communications for the Amity team. She has an educational background in journalism and English literature, with writing published in Stanford University News Service, Palo Alto Weekly, and Gentry Magazine.",
        "education": "B.A. in English, Colby College",
        "previousRole": "Recruiting and corporate communications at Adaptive Insights (now Workday Adaptive Planning).",
        "hiddenTalent": "DJ",
        "favoriteMeal": "4505 Cheeseburger with spicy fries",
        "favoriteAdventure": "Exploring the Scottish highlands solo, by train (and a couple hitchhiked car rides)",
        "bookRecommendation": "Educated by Tara Westover",
        "linkedin": "https://www.linkedin.com/in/christinadong/"
    },
    "peggy": {
        "name": "Peggy Yan",
        "title": "Finance & Operations Manager",
        "origin": "San Francisco, CA",
        "photo": "assets/images/yan.jpg",
        "bio": "Peggy provides support for accounting, finance, compliance, and investor relations functions at Amity Ventures.",
        "education": "B.A. in Economics, University of California, San Diego",
        "previousRole": "Senior Associate at Paradigm, where she oversaw financial and performance reporting. Assurance and Advisory practice at Frank, Rimerman + Co. LLP, serving venture capital and technology clients.",
        "interests": "Travel hacks, cooking, and good grub",
        "firstJob": "Math tutor",
        "bookRecommendation": "The Immortal Life of Henrietta Lacks by Rebecca Skloot",
        "linkedin": "https://www.linkedin.com/in/peggy-yan/"
    },
    "camryn": {
        "name": "Camryn Woehrle",
        "title": "Executive Assistant",
        "origin": "San Francisco, CA",
        "photo": "assets/images/woehrle.jpg",
        "bio": "Camryn manages executive support, administrative operations, deal flow support, and communications for the Amity team. Prior to joining Amity, she worked in full life cycle recruiting at Insight Global, supporting clients and professionals throughout the hiring process.",
        "education": "B.A. in Psychology and Human Development, Washington State University",
        "previousRole": "Recruiting and staffing at Insight Global.",
        "interests": "Pilates, traveling, skiing, reading, and time with friends and family",
        "bookRecommendation": "Untamed by Glennon Doyle",
        "linkedin": "https://www.linkedin.com/in/camryn-woehrle-a6960624a/"
    }
};
const boardUrls = {"MaintainX":"https://www.getmaintainx.com/","Ditto":"https://www.ditto.live/","Talkdesk":"https://www.talkdesk.com/","Arketa":"https://www.arketa.com/","Carta":"https://carta.com/","Snyk":"https://snyk.io/","Athelas":"https://www.athelas.com/","CaptivateIQ":"https://www.captivateiq.com/","Sully.ai":"https://www.sully.ai/","Socure":"https://www.socure.com/","Qumulo":"https://qumulo.com/","Edge Delta":"https://edgedelta.com/","Accelevents":"https://www.accelevents.com/","Avochato":"https://www.avochato.com/","Borderless Labs":"https://borderless.xyz/","Causely":"https://www.causely.ai/","Column":"https://www.column.us/","ControlRooms.ai":"https://www.controlrooms.ai/","Evisort":"https://www.evisort.com/","Prompt Health":"https://www.prompthealth.com/","Stationwise":"https://www.stationwise.com/","Tilly":"https://tillytherapy.com/","Usage AI":"https://www.usage.ai/","EquipmentShare":"https://www.equipmentshare.com/","Lucenia":"https://lucenia.io/","Ouster":"https://ouster.com/","Nito":"https://trynito.ai/","Burrow":"https://burrow.com/","xAI":"https://x.ai/","Honey":"https://www.joinhoney.com/","Lime":"https://www.li.me/","Truepill":"https://truepill.com/","Airbnb":"https://www.airbnb.com/","Prive":"https://www.tryprive.com/","Factored Quality":"https://www.factoredquality.com/","OurFirm.ai":"https://ourfirm.ai/","xFigura":"https://xfigura.ai/","Isara":"https://www.isara.io/","OpenEvidence":"https://www.openevidence.com/","American Advanced Materials":"https://americanadvanced.com/","Yaxle":"https://www.partbay.com/"};
// GENERATED: home-member-data:end

function openTeamModal(memberId) {
    const member = homeMemberData[memberId];
    if (!member) return;

    const modal = document.getElementById('member-modal');
    const inner = document.getElementById('modal-inner');

    let html = `
        <div class="modal-header">
            <div class="modal-photo">
                <img src="${member.photo}" alt="${member.name}">
            </div>
            <div class="modal-header-info">
                <h2>${member.name}</h2>
                <span class="modal-title">${member.title}</span>
                ${member.origin ? `<span class="modal-origin">${member.origin}</span>` : ''}
                <div class="modal-links">
                    ${member.linkedin ? `<a href="${member.linkedin}" target="_blank" rel="noopener" class="modal-linkedin">LinkedIn</a>` : ''}
                    ${member.twitter ? `<a href="${member.twitter}" target="_blank" rel="noopener" class="modal-linkedin">X</a>` : ''}
                    ${member.website ? `<a href="${member.website}" target="_blank" rel="noopener" class="modal-linkedin">Website</a>` : ''}
                </div>
            </div>
        </div>
        <div class="modal-body">
            ${member.bio.split('\n\n').map(function(p) { return '<p class="modal-bio">' + p + '</p>'; }).join('')}
    `;

    if (member.education) {
        html += `
            <div class="modal-section">
                <h4>Education</h4>
                <p>${member.education}</p>
            </div>
        `;
    }

    if (member.previousRole) {
        html += `
            <div class="modal-section">
                <h4>Background</h4>
                <p>${member.previousRole}</p>
            </div>
        `;
    }

    if (member.careerHighlights) {
        html += `
            <div class="modal-section">
                <h4>Background</h4>
                <ul class="modal-list">
                    ${member.careerHighlights.map(function(highlight) { return `<li>${highlight}</li>`; }).join('')}
                </ul>
            </div>
        `;
    }

    if (member.boards) {
        html += `
            <div class="modal-section">
                <h4>Partner To</h4>
                <div class="modal-tags">${member.boards.map(function(board) { var url = typeof boardUrls !== 'undefined' && boardUrls[board]; return url ? `<a href="${url}" target="_blank" rel="noopener noreferrer" class="modal-tag">${board}</a>` : `<span class="modal-tag">${board}</span>`; }).join('')}</div>
            </div>
        `;
    }

    if (member.holdings) {
        html += `
            <div class="modal-section">
                <h4>Key Holdings</h4>
                <div class="modal-tags">${member.holdings.map(function(holding) { return `<span class="modal-tag">${holding}</span>`; }).join('')}</div>
            </div>
        `;
    }

    if (member.cryptoNote) {
        html += `
            <div class="modal-section">
                <h4>Digital Assets</h4>
                <p>${member.cryptoNote}</p>
            </div>
        `;
    }

    if (member.community) {
        html += `
            <div class="modal-section">
                <h4>Community</h4>
                <p>${member.community}</p>
            </div>
        `;
    }

    // Fun facts (grey footer section)
    const funFacts = [];
    if (member.interests) funFacts.push({ label: 'Interests', value: member.interests });
    if (member.firstJob) funFacts.push({ label: 'First Job', value: member.firstJob });
    if (member.hiddenTalent) funFacts.push({ label: 'Hidden Talent', value: member.hiddenTalent });
    if (member.favoriteMeal) funFacts.push({ label: 'Favorite Meal', value: member.favoriteMeal });
    if (member.favoriteAdventure) funFacts.push({ label: 'Favorite Adventure', value: member.favoriteAdventure });
    if (member.alternateCareer) funFacts.push({ label: 'Alternate Career', value: member.alternateCareer });
    if (member.bucketList) funFacts.push({ label: 'Bucket List', value: member.bucketList });
    if (member.bookRecommendation) funFacts.push({ label: 'Book Recommendation', value: member.bookRecommendation });

    if (funFacts.length > 0) {
        html += `
            <div class="modal-section modal-fun-facts">
                ${funFacts.map(function(fact) {
                    return `
                        <div class="fun-fact">
                            <span class="fun-fact-label">${fact.label}</span>
                            <span class="fun-fact-value">${fact.value}</span>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    html += '</div>';

    inner.innerHTML = html;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeTeamModal() {
    const modal = document.getElementById('member-modal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

document.querySelectorAll('.modal-backdrop, .modal-close').forEach(function(el) {
    el.addEventListener('click', closeTeamModal);
});

document.querySelectorAll('.team-home-member').forEach(function(member) {
    member.addEventListener('click', function() {
        openTeamModal(member.dataset.member);
    });
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeTeamModal();
    }
});

// Nav: transparent over hero, solid after scrolling past
const nav = document.querySelector('nav');
const hero = document.querySelector('.hero');

function updateNav() {
    if (window.scrollY > hero.offsetHeight - 80) {
        nav.classList.add('nav-scrolled');
    } else {
        nav.classList.remove('nav-scrolled');
    }
}

// Parallax on hero background image
const heroBgImg = document.querySelector('.hero-bg video');
const isMobile = window.matchMedia('(max-width: 768px)').matches;

function updateParallax() {
    if (isMobile) return;
    if (window.scrollY < window.innerHeight) {
        heroBgImg.style.transform = 'translateY(' + (window.scrollY * 0.3) + 'px)';
    }
}

// Scroll reveal via IntersectionObserver
const revealEls = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealEls.forEach(function(el) { revealObserver.observe(el); });

// Unified scroll listener
window.addEventListener('scroll', function() {
    requestAnimationFrame(function() {
        updateNav();
        updateParallax();
    });
}, { passive: true });

updateNav();
