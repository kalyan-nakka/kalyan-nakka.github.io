// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-media",
          title: "Media",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/media/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Summary of my education, experience, accolades and others.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "media-blog-オンデバイスaiは壊れて悪用可能か-is-on-device-ai-broken-and-exploitable-assessing-the-trust-and-ethics-in-small-language-models-ai-benchmark-research-japanese",
          title: '[BLOG] オンデバイスAIは壊れて悪用可能か？(Is On-Device AI Broken and Exploitable? Assessing the Trust and Ethics in...',
          description: "",
          section: "Media",},{id: "media-social-media-quantized-small-language-models-slms-on-devices-respond-to-harmful-queries-directly-this-poses-significant-safety-risks-this-paper-introduces-litelmguard-x-twitter-rohan-paul",
          title: '[SOCIAL MEDIA] Quantized Small Language Models (SLMs) on devices respond to harmful queries...',
          description: "",
          section: "Media",},{id: "media-blog-aiに特別な任務を与えて騙す-bitbypass攻撃-note-japanese",
          title: '[BLOG]   AIに特別な任務を与えて騙す!!──BitBypass攻撃, Note (Japanese)',
          description: "",
          section: "Media",},{id: "media-sec-vuln-db-bitstream-camouflage-jailbreak-promptfoo",
          title: '[SEC. VULN. DB]   Bitstream Camouflage Jailbreak, Promptfoo',
          description: "",
          section: "Media",},{id: "media-social-media-researchers-unveil-bitbypass-a-new-attack-that-bypasses-llm-safety-filters-linkedin-enoch-kan",
          title: '[SOCIAL MEDIA] Researchers unveil BitBypass, a new attack that bypasses LLM safety filters,...',
          description: "",
          section: "Media",},{id: "media-sec-vuln-db-slm-quantization-direct-harms-promptfoo",
          title: '[SEC. VULN. DB]   SLM Quantization Direct Harms, Promptfoo',
          description: "",
          section: "Media",},{id: "media-news-lg-uplus-ixi-o-leak-undermines-on-device-ai-security-claims-chosun-biz-en",
          title: '[NEWS] LG Uplus ixi-O leak undermines on-device AI security claims, Chosun Biz En...',
          description: "",
          section: "Media",},{id: "media-news-비즈톡톡-온디바이스라-안전-lg유플러스-익시오-보안-사고에-불안-daum-korean",
          title: '[NEWS]   [비즈톡톡] “온디바이스라 안전” LG유플러스 익시오 보안 사고에 ‘불안’, Daum (Korean)',
          description: "",
          section: "Media",},{id: "media-blog-bitbypass-jailbreaking-llms-with-bitstream-camouflage-failure-first-daily-paper",
          title: '[BLOG]   BitBypass: Jailbreaking LLMs with Bitstream Camouflage, Failure-First (Daily Paper)',
          description: "",
          section: "Media",},{id: "media-newsletter-bitbypass-binary-word-substitution-defeats-multiple-guard-systems-g360-technologies",
          title: '[NEWSLETTER]   BitBypass: Binary Word Substitution Defeats Multiple Guard Systems, G360 Technologies',
          description: "",
          section: "Media",},{id: "media-sec-vuln-db-mai-2025-0010-bitbypass-bitstream-camouflage-jailbreak-mend-io-ai",
          title: '[SEC. VULN. DB]   MAI-2025-0010 (BitBypass bitstream camouflage jailbreak), Mend.io AI',
          description: "",
          section: "Media",},{id: "media-social-media-think-of-guardrails-like-the-barriers-on-a-mountain-road-linkedin-jyoti-p",
          title: '[SOCIAL MEDIA] Think of guardrails like the barriers on a mountain road..., LinkedIn...',
          description: "",
          section: "Media",},{id: "media-social-media-your-ai-agent-just-wiped-the-database-and-there-was-no-hacker-behind-it-x-twitter-xiaoanlab",
          title: '[SOCIAL MEDIA] Your AI agent just wiped the database — and there was...',
          description: "",
          section: "Media",},{id: "media-social-media-ai-agent-wiped-your-files-this-system-replays-the-incident-to-find-the-real-cause-instagram-mengpaper",
          title: '[SOCIAL MEDIA] AI agent wiped your files? This system replays the incident to...',
          description: "",
          section: "Media",},{id: "media-social-media-what-if-your-organisation-s-next-ai-security-incident-doesn-t-involve-a-hacker-linkedin-okeke-michael",
          title: '[SOCIAL MEDIA] What if your organisation’s next AI security incident doesn’t involve a...',
          description: "",
          section: "Media",},{id: "media-blog-ai-agents-62-accidents-out-of-72-with-no-attacker-at-all-mirlabs",
          title: '[BLOG] AI agents: 62 accidents out of 72 with no attacker at all,...',
          description: "",
          section: "Media",},{id: "news-status-started-as-a-cs-ms-student-in-eecs-dept-tamuk",
          title: '[STATUS]   Started as a CS MS student in EECS Dept. @ TAMUK.',
          description: "",
          section: "News",},{id: "news-honor-received-the-rockwell-international-scholarship-and-computer-science-graduate-scholarship-from-eecs-tamuk-many-thanks-for-the-support",
          title: '[HONOR] Received the Rockwell International Scholarship and Computer Science Graduate Scholarship from EECS...',
          description: "",
          section: "News",},{id: "news-honor-received-the-dean-39-s-merit-scholarship-from-college-of-engineering-tamuk-many-thanks-for-the-support",
          title: '[HONOR] Received the Dean&amp;#39;s Merit Scholarship from College of Engineering @ TAMUK. Many...',
          description: "",
          section: "News",},{id: "news-status-successfully-defended-my-ms-thesis-slides-at-tamuk-advised-by-dr-habib-m-ammari-in-the-wiseman-research-lab",
          title: '[STATUS] Successfully defended my MS Thesis (slides) at TAMUK, advised by Dr. Habib...',
          description: "",
          section: "News",},{id: "news-presentation-presented-virtually-our-work-on-pqc-grade-ieee-2030-5-network-for-ders-at-sunspec-alliance-annual-meeting-2022",
          title: '[PRESENTATION] Presented (virtually) our work on PQC-grade IEEE 2030.5 network for DERs, at...',
          description: "",
          section: "News",},{id: "news-presentation-presented-our-work-developing-k-csqu-a-connected-k-coverage-protocol-for-2d-wsns-at-texas-a-amp-amp-m-graduate-science-and-engineering-research-colloquium-2023",
          title: '[PRESENTATION] Presented our work developing k-CSqu, a connected k-coverage protocol for 2D-WSNs, at...',
          description: "",
          section: "News",},{id: "news-award-received-the-distinguished-student-award-from-college-of-graduate-studies-tamuk-many-thanks-for-the-acknowledgment",
          title: '[AWARD] Received the Distinguished Student Award from College of Graduate Studies @ TAMUK....',
          description: "",
          section: "News",},{id: "news-status-i-received-my-cs-ms-degree-from-eecs-dept-tamuk-i-deeply-appreciate-all-the-support-and-help-from-my-family-advisor-collaborators-and-friends",
          title: '[STATUS] I received my CS MS degree from EECS Dept. @ TAMUK. I...',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-st-k-csqu-a-stochastic-connected-k-coverage-protocol-for-2d-wsns-is-accepted-in-ieee-iscc-2023-conference",
          title: '[PAPER] Our paper on St-k-CSqu, a stochastic connected k-coverage protocol for 2D-WSNs, is...',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-k-csqu-is-accepted-in-jpdc-journal",
          title: '[PAPER]   Our paper on k-CSqu is accepted in JPDC journal.',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-pqc-grade-ieee-2030-5-network-for-ders-is-accepted-in-ieee-isgt-2024-conference",
          title: '[PAPER] Our paper on PQC-grade IEEE 2030.5 network for DERs, is accepted in...',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-k-indi-a-connected-k-coverage-protocol-for-2d-wsns-is-accepted-in-adhoc-networks-journal",
          title: '[PAPER] Our paper on k-InDi, a connected k-coverage protocol for 2D-WSNs, is accepted...',
          description: "",
          section: "News",},{id: "news-status-started-as-a-cs-phd-student-in-cse-dept-tamu-advised-by-dr-nitesh-saxena-in-the-spies-research-lab",
          title: '[STATUS] Started as a CS PhD student in CSE Dept. @ TAMU, advised...',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-blockchain-based-security-platform-for-solar-farms-led-by-bohyun-ahn-is-accepted-in-ieee-ecce-2024-conference",
          title: '[PAPER] Our paper on blockchain-based security platform for solar farms, led by Bohyun...',
          description: "",
          section: "News",},{id: "news-poster-presented-our-on-device-slms-study-for-understanding-their-trust-and-ethics-gap-at-texas-a-amp-amp-m-global-cyber-research-institute-annual-summit-2024",
          title: '[POSTER] Presented our on-device SLMs study, for understanding their trust and ethics gap,...',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-blockchain-assisted-resilient-control-platform-for-ders-led-by-seerin-ahmad-is-accepted-in-ieee-access-journal",
          title: '[PAPER] Our paper on blockchain-assisted resilient control platform for DERs, led by Seerin...',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-het-k-csqu-a-heterogeneous-connected-k-coverage-protocol-for-2d-wsns-is-accepted-in-acm-tosn-journal",
          title: '[PAPER] Our paper on Het-k-CSqu, a heterogeneous connected k-coverage protocol for 2D-WSNs, is...',
          description: "",
          section: "News",},{id: "news-poster-presented-our-on-device-slms-study-at-texas-a-amp-amp-m-initiative-for-connected-intelligence-2025-workshop",
          title: '[POSTER] Presented our on-device SLMs study at Texas A&amp;amp;amp;M Initiative for Connected Intelligence...',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-ml-framework-for-assessing-cryptographic-indistinguishability-led-by-jimmy-dani-is-accepted-in-pst-2025-conference",
          title: '[PAPER] Our paper on ML framework for assessing cryptographic indistinguishability, led by Jimmy...',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-st-k-indi-a-stochastic-connected-k-coverage-protocol-for-2d-wsns-is-accepted-in-stwimob-workshop-ieee-wimob-2025-conference",
          title: '[PAPER] Our paper on St-k-InDi, a stochastic connected k-coverage protocol for 2D-WSNs, is...',
          description: "",
          section: "News",},{id: "news-poster-presented-our-work-on-developing-litelmguard-at-texas-a-amp-amp-m-global-cyber-research-institute-annual-summit-2025",
          title: '[POSTER] Presented our work on developing LiteLMGuard at Texas A&amp;amp;amp;M Global Cyber Research...',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-litelmguard-is-accepted-in-ijcnlp-aacl-2025-conference",
          title: '[PAPER]   Our paper on LiteLMGuard is accepted in IJCNLP-AACL 2025 conference.',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-blockchain-based-security-platform-for-solar-farms-led-by-bohyun-ahn-is-accepted-in-ieee-tia-journal",
          title: '[PAPER] Our paper on blockchain-based security platform for solar farms, led by Bohyun...',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-bitbypass-is-accepted-in-eacl-2026-conference",
          title: '[PAPER]   Our paper on BitBypass is accepted in EACL 2026 conference.',
          description: "",
          section: "News",},{id: "news-paper-the-extended-version-of-our-pst-2025-paper-for-assessing-cryptographic-indistinguishability-led-by-jimmy-dani-is-accepted-in-cryptography-journal",
          title: '[PAPER] The extended version of our PST 2025 paper, for assessing cryptographic indistinguishability,...',
          description: "",
          section: "News",},{id: "news-poster-presented-our-bitbypass-and-litelmguard-research-at-texas-a-amp-amp-m-initiative-for-connected-intelligence-2026-workshop",
          title: '[POSTER] Presented our BitBypass and LiteLMGuard research at Texas A&amp;amp;amp;M Initiative for Connected...',
          description: "",
          section: "News",},{id: "news-presentation-presented-our-llms-jailbreaking-research-bitbypass-at-the-eacl-2026-conference",
          title: '[PRESENTATION]   Presented our LLMs jailbreaking research, BitBypass, at the EACL 2026 conference.',
          description: "",
          section: "News",},{id: "news-status-started-as-a-phd-research-intern-in-the-applied-ai-research-team-centific",
          title: '[STATUS] Started as a PhD Research Intern in the Applied AI Research Team...',
          description: "",
          section: "News",},{id: "news-poster-presented-our-llms-jailbreaking-research-bitbypass-in-the-texas-security-workshop-2026-the-university-of-texas-at-dallas",
          title: '[POSTER] Presented our LLMs jailbreaking research, BitBypass, in the Texas Security Workshop 2026...',
          description: "",
          section: "News",},{id: "news-poster-presented-our-llms-jailbreaking-research-bitbypass-at-texas-a-amp-amp-m-global-cyber-research-institute-annual-summit-2026",
          title: '[POSTER] Presented our LLMs jailbreaking research, BitBypass, at Texas A&amp;amp;amp;M Global Cyber Research...',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-on-device-slms-study-is-accepted-in-eacl-2027-conference",
          title: '[PAPER] Our paper on on-device SLMs study is accepted in EACL 2027 conference....',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/VSKalyan_Nakka_CV.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6B%61%6C%79%61%6E@%74%61%6D%75.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/kalyan-nakka", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/kalyan-nakka", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=vrwOwf4AAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
