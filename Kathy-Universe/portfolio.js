    const MIND_NODES = [
      {
        id: 'about-me', color: '#8470FF', targetSection: 'about',
        en: {
          category: '01 · IDENTITY & ROOTS', title: 'About Me', short: 'About Me',
          desc: 'Curiosity about computers since age 3, admitted to IT KMITL via Quota (Science Talent Type 2), and grew into a hybrid professional connecting technology, product thinking, and business operations.',
          chips: ['IT KMITL (Quota)', 'Tech + Product Hybrid', 'Continuous Learner'],
          cta: 'Go to About & Education'
        },
        th: {
          category: '01 · ตัวตนและจุดเริ่มต้น', title: 'About Me', short: 'About Me',
          desc: 'มีความสนใจด้านคอมพิวเตอร์มาตั้งแต่วัยเด็ก เข้าศึกษาคณะเทคโนโลยีสารสนเทศ สจล. ผ่านรอบโควต้าความสามารถพิเศษทางวิทยาศาสตร์ ประเภท 2 และพัฒนาสายงานในฐานะผู้เชื่อมโยงระหว่าง Technology และ Product',
          chips: ['IT สจล. (รอบโควต้า)', 'Tech + Product Hybrid', 'การเรียนรู้อย่างต่อเนื่อง'],
          cta: 'ดูประวัติและการศึกษา'
        }
      },
      {
        id: 'product-ba', color: '#7DD3FC', targetSection: 'work',
        en: {
          category: '02 · PRODUCT & ANALYSIS', title: 'Product & BA', short: 'Product & BA',
          desc: 'Hands-on Product Owner, Business Analyst, and Project Coordinator experience across Finema (public & private clients: Verifined, E-Cert, ETDA), Rabbit Finance, Efficient dot GURU, HODCOT (AIS RSP), and Wansida Clinic.',
          chips: ['Finema & ETDA', 'Rabbit Finance', 'AIS RSP', 'Wansida Clinic'],
          cta: 'Explore Work & Case Studies'
        },
        th: {
          category: '02 · PRODUCT & BA', title: 'Product & BA', short: 'Product & BA',
          desc: 'ประสบการณ์ทำงานจริงในบทบาท Product Owner, Business Analyst และ Project Coordinator ทั้งที่ Finema (ลูกค้าภาครัฐและเอกชน), Rabbit Finance, Efficient dot GURU, โครงการ AIS RSP และ Wansida Clinic',
          chips: ['Finema & ETDA', 'Rabbit Finance', 'AIS RSP', 'Wansida Clinic'],
          cta: 'ดูผลงานและ Case Studies'
        }
      },
      {
        id: 'game-dev', color: '#FDE68A', targetSection: 'games',
        en: {
          category: '03 · INTERACTIVE & GAMES', title: 'Game Dev', short: 'Game Dev',
          desc: 'Developing 3 active game titles (Fill a Word: Thai Edition, Tiny Paw Island, Forgotten Island) using modern technologies alongside AI, backed by full-time experience as a Video Game Administrator & Community Manager.',
          chips: ['Fill a Word (TH)', 'Tiny Paw Island', 'Forgotten Island'],
          cta: 'Explore Game Projects'
        },
        th: {
          category: '03 · GAME DEVELOPMENT', title: 'Game Dev', short: 'Game Dev',
          desc: 'ปัจจุบันมีเกมที่อยู่ภายใต้การพัฒนา 3 เกม ได้แก่ Fill a Word (Thai Edition), Tiny Paw Island และ Forgotten Island โดยนำเทคโนโลยีต่างๆ มาใช้ควบคู่กับ AI พร้อมประสบการณ์ทำงานประจำในอุตสาหกรรมเกม',
          chips: ['Fill a Word (TH)', 'Tiny Paw Island', 'Forgotten Island'],
          cta: 'ดูโปรเจกต์เกมที่กำลังพัฒนา'
        }
      },
      {
        id: 'tech-security', color: '#F472B6', targetSection: 'journey',
        en: {
          category: '04 · ENGINEERING ROOTS', title: 'Tech & Security', short: 'Tech & Security',
          desc: 'Practical foundations in Network & Systems (Wireless Positioning RSSI & ED), Security Engineer Internship at Datapro Computer Systems (DCS), and Full-Stack Development at Penguin Digital & Efficient dot GURU.',
          chips: ['Network & Systems', 'DCS Security Intern', 'Full-Stack Dev'],
          cta: 'View Experience Timeline'
        },
        th: {
          category: '04 · พื้นฐานสายเทค & เน็ตเวิร์ก', title: 'Tech & Security', short: 'Tech & Security',
          desc: 'พื้นฐานด้านระบบเครือข่ายจากแขนง Network & Systems (สจล.), ประสบการณ์ฝึกงาน Security Engineer ที่ Datapro Computer Systems (DCS) และงานพัฒนา Full-Stack ที่ Penguin Digital กับ Efficient dot GURU',
          chips: ['Network & Systems', 'DCS Security', 'Full-Stack Dev'],
          cta: 'ดูไทม์ไลน์ประสบการณ์'
        }
      },
      {
        id: 'trainer-examiner', color: '#6EE7B7', targetSection: 'awards',
        en: {
          category: '05 · OFFICIAL APPOINTMENTS', title: 'Trainer & Examiner', short: 'Trainer & DSD',
          desc: 'Appointed National Skill Standard Testing Examiner in 3 fields (Generative AI Level 2, Thai Massage Level 1-2, Western Spa Level 1), IT Officer & E-Testing Admin at Wansida Testing Center, and DSD External Trainer.',
          chips: ['3 DSD Fields', 'E-Testing Admin', 'External Trainer'],
          cta: 'View Awards & Appointments'
        },
        th: {
          category: '05 · ผู้ทดสอบมาตรฐานฯ & วิทยากร', title: 'Trainer & Examiner', short: 'วิทยากร & กรมพัฒน์ฯ',
          desc: 'ผู้ทดสอบมาตรฐานฝีมือแรงงาน 3 สาขา (Generative AI ระดับ 2, พนักงานนวดไทย ระดับ 1-2, สปาตะวันตก ระดับ 1), เจ้าหน้าที่สารสนเทศและผู้ดูแลระบบ E-Testing ศูนย์ทดสอบฯ วรรษิดา และวิทยากรบุคคลภายนอกกรมพัฒนาฝีมือแรงงาน',
          chips: ['ผู้ทดสอบฯ 3 สาขา', 'E-Testing Admin', 'วิทยากรกรมพัฒน์ฯ'],
          cta: 'ดูรางวัลและการแต่งตั้ง'
        }
      },
      {
        id: 'events-beyond', color: '#A598FF', targetSection: 'events',
        en: {
          category: '06 · EVENTS & COMMUNITY', title: 'Events & Beyond', short: 'Events & Beyond',
          desc: 'Real-world involvement across ETDA Testbed seminars, provincial DSD training workshops, U-League Esport staffing, Inphonic Music Club, MV production, and rural school building volunteer camps.',
          chips: ['ETDA Testbed', 'DSD Workshops', 'MV & Esport', 'Volunteer Camps'],
          cta: 'Explore Events & Activities'
        },
        th: {
          category: '06 · กิจกรรม & คอมมูนิตี้', title: 'Events & Beyond', short: 'Events & Beyond',
          desc: 'ประสบการณ์ภาคสนามทั้งงานสัมมนา ETDA Testbed, งานอบรมและวิทยากรกรมพัฒนาฝีมือแรงงาน, สตาฟท์ U-League Esport, ประธานชมรมดนตรี Inphonic, เบื้องหลังการถ่ายทำ MV และค่ายอาสาสร้างโรงเรียน',
          chips: ['ETDA Testbed', 'วิทยากรกรมพัฒน์ฯ', 'MV & Esport', 'ค่ายอาสา'],
          cta: 'ดูกิจกรรมและงานอบรม'
        }
      },
      {
        id: 'recommendations', color: '#93B4FF', targetSection: 'endorsements',
        en: {
          category: '07 · ENDORSEMENTS', title: 'Recommendations', short: 'Recommendations',
          desc: '6 verified LinkedIn recommendations from Product Owners, Software Engineers, and Entrepreneurs highlighting versatility, Agile ownership, and problem-solving energy.',
          chips: ['6 Colleagues', 'Blockfint · ttb · Bitkub', 'Verified on LinkedIn'],
          cta: 'Read Recommendations'
        },
        th: {
          category: '07 · คำแนะนำจากเพื่อนร่วมงาน', title: 'Recommendations', short: 'คำแนะนำ',
          desc: 'คำแนะนำจริงจากเพื่อนร่วมงานและผู้ร่วมโปรเจกต์ 6 ท่านบน LinkedIn ทั้งสาย Product Owner, Software Engineer และผู้ประกอบการ',
          chips: ['เพื่อนร่วมงาน 6 ท่าน', 'Blockfint · ttb · Bitkub', 'ต้นฉบับบน LinkedIn'],
          cta: 'อ่านคำแนะนำทั้งหมด'
        }
      }
    ];
    const CASE_STUDIES = [
      {
        key: 'wansida', span: 'span-8', category: 'product',
        driveLink: null,
        en: {
          badge: 'TECHNOLOGY & BUSINESS OPERATIONS', period: 'FEB 2022 - PRESENT',
          title: 'Wansida Clinic | Digital Booking Queue & Operations',
          summary: 'Joined the family clinic to handle technology first, applying Product Owner skills and workflows to move away from paper-based queues, before expanding into both tech and business operations.',
          problem: 'The clinic originally relied on a traditional paper-based queue system, creating an opportunity to make appointment booking clearer and more organized.',
          action: [
            'Applied Product Owner practices to identify operational needs, initiate the idea, and define clear requirements for a digital booking queue system.',
            'Coordinated directly with the developer responsible for building the system and supported day-to-day usage at the clinic.',
            'Later expanded into broader business operations, client coordination, training, and representing Wansida Clinic at technology and wellness seminars.'
          ],
          result: 'Brought a practical digital booking queue into daily use while keeping technology connected with business operations and external outreach.',
          tags: ['Product Owner Practices', 'Requirements', 'Booking Queue System', 'Business Operations']
        },
        th: {
          badge: 'TECHNOLOGY & BUSINESS OPERATIONS', period: 'ก.พ. 2022 - ปัจจุบัน',
          title: 'Wansida Clinic | ระบบจองคิวดิจิทัล & Business Operations',
          summary: 'เริ่มต้นจากการเข้ามาช่วยดูฝั่ง Tech ให้กิจการคลินิกของครอบครัว โดยใช้ทักษะและกระบวนการทำงานแบบ Product Owner พัฒนาระบบจองคิว ก่อนขยายมาดูแลทั้งฝั่ง Tech และ Business Operations ควบคู่กันค่ะ',
          problem: 'ช่วงแรกคลินิกยังใช้วิธีจดคิวบนกระดาษแบบเดิม จึงมองเห็นโอกาสในการปรับระบบนัดหมายให้เป็นระเบียบและใช้งานสะดวกขึ้น',
          action: [
            'ใช้กระบวนการแบบ Product Owner ตั้งแต่จับโจทย์หน้างาน ริเริ่มไอเดีย และเขียน Requirements สำหรับระบบจองคิวดิจิทัล',
            'ประสานงานกับ Developer ที่พัฒนาเว็บแอปพลิเคชัน และดูแลการใช้งานจริงภายในคลินิก',
            'ต่อมาขยายความรับผิดชอบมาดูแลฝั่ง Business Operations ทั้งคุยลูกค้า ประสานงาน สอนงาน และเป็นตัวแทนคลินิกไปร่วมงานสัมมนาด้าน Technology และ Wellness'
          ],
          result: 'มีระบบจองคิวดิจิทัลใช้งานจริงในคลินิก และได้พัฒนาทักษะรอบด้านทั้งฝั่ง Tech และฝั่งการบริหารงานธุรกิจค่ะ',
          tags: ['Product Owner Practices', 'Requirements', 'ระบบจองคิวดิจิทัล', 'Business Operations']
        }
      },
      {
        key: 'finema', span: 'span-6', category: 'fintech',
        en: {
          badge: 'BLOCKCHAIN · DID & E-CERT', period: 'JUL 2020 - MAR 2021',
          title: 'Finema | Verifined e-KYC, E-Cert & Blockchain Products',
          summary: 'My most technically intensive startup experience, working as Product Owner and Business Analyst across Finema\'s own Blockchain-based Digital Identity products (Verifined e-KYC, E-Cert) and client software projects.',
          problem: 'Building Blockchain-based identity verification and electronic certificate (E-Cert) solutions required balancing strict security and compliance with practical usability for both enterprise and government clients.',
          action: [
            'Worked as PO and BA on Verifined (e-KYC & Decentralized Identity) and E-Cert solutions, coordinating requirements, backlog priorities, and development sprints.',
            'Supported both in-house tech products and software-house projects (many through government e-bidding) to understand how product and project delivery differ.'
          ],
          result: 'Gained deep hands-on experience in Blockchain, Decentralized Identity, e-KYC, and E-Cert workflows across technical and public-sector contexts.',
          tags: ['Blockchain', 'Verifined e-KYC', 'E-Cert', 'Decentralized ID', 'PO & BA']
        },
        th: {
          badge: 'BLOCKCHAIN · DID & E-CERT', period: 'ก.ค. 2020 - มี.ค. 2021',
          title: 'Finema | ระบบ Verifined e-KYC, E-Cert & Blockchain',
          summary: 'เป็นที่ที่เคธได้สัมผัสงาน Tech และ Blockchain เข้มข้นที่สุดค่ะ ทำทั้งตำแหน่ง Product Owner และ Business Analyst ดูแลทั้งโปรดักต์ของบริษัทเอง (ระบบยืนยันตัวตน Verifined, ระบบ E-Cert) และงานพัฒนาซอฟต์แวร์ให้ลูกค้า',
          problem: 'ระบบพิสูจน์ยืนยันตัวตนและใบรับรองอิเล็กทรอนิกส์ (E-Cert) บน Blockchain มีความซับซ้อนทั้งเรื่อง Security และมาตรฐานใช้งานจริงกับลูกค้าองค์กรและภาครัฐ',
          action: [
            'ดูแล Backlog, เก็บ Requirements และประสานงานทีมพัฒนาสำหรับผลิตภัณฑ์ Verifined (e-KYC / DID) และระบบ E-Cert',
            'ทำงานครอบคลุมทั้งฝั่ง Product ของบริษัทเองและฝั่งรับพัฒนาซอฟต์แวร์ (ส่วนใหญ่เป็นงาน E-Bidding ภาครัฐ) ทำให้เห็นความต่างของงานทั้ง 2 แบบชัดเจน'
          ],
          result: 'ได้ประสบการณ์เชิงลึกด้าน Blockchain, Digital Identity, e-KYC และ E-Cert รวมถึงการทำงานร่วมกับทีม Developer ในสตาร์ทอัพสายเทคอย่างใกล้ชิดค่ะ',
          tags: ['Blockchain', 'Verifined e-KYC', 'E-Cert', 'Decentralized ID', 'PO & BA']
        }
      },
      {
        key: 'finema-etda', span: 'span-6', category: 'product',
        en: {
          badge: 'PROJECT COORDINATION · PUBLIC SECTOR', period: 'JAN 2021 - MAR 2021',
          title: 'Finema | ETDA Social Media Mobile Application & Testbed',
          summary: 'Alongside PO & BA duties at Finema, coordinated delivery of a Social Media Mobile Application for ETDA from requirements to handover, and participated in ETDA Testbed on electronic documents for medical reimbursement.',
          problem: 'A public-sector mobile app project required tight alignment between ETDA stakeholders, TOR documentation, outsourced developers, onsite training, and financial sign-offs.',
          action: [
            'Coordinated client meetings, gathered business requirements, prepared Terms of Reference (TOR), and designed application UX/UI and functional specs.',
            'Worked with outsourced developers through planning, development, launch, and final handover.',
            'Organized 2 onsite training sessions at ETDA (Admin Training & Developer Training) including venue, equipment, and live broadcast, and prepared project financial documents (billing, invoices, receipts) for executive approval.'
          ],
          result: 'Successfully coordinated the mobile application through launch, onsite training, and final handover to ETDA.',
          tags: ['Project Coordinator', 'ETDA', 'ETDA Testbed', 'TOR & UX/UI', 'Client Handover']
        },
        th: {
          badge: 'PROJECT COORDINATION · ภาครัฐ', period: 'ม.ค. 2021 - มี.ค. 2021',
          title: 'Finema | โครงการ Mobile Application (ETDA) & ETDA Testbed',
          summary: 'ช่วงท้ายที่ Finema ได้รับผิดชอบงาน Project Coordinator เพิ่มเติม สำหรับโครงการพัฒนา Social Media Mobile Application ให้ ETDA ตั้งแต่ต้นจนส่งมอบงาน รวมถึงร่วมงานสัมมนา ETDA Testbed ด้านเอกสารอิเล็กทรอนิกส์สำหรับกระบวนการเบิกค่ารักษาพยาบาลค่ะ',
          problem: 'โครงการภาครัฐต้องประสานงานหลายส่วนให้ตรงตามกรอบ TOR ทั้งฝั่งลูกค้า ทีม Outsourced Developers การจัดอบรมหน้างาน และเอกสารการเงินโครงการ',
          action: [
            'ประสานประชุมกับลูกค้า เก็บ Business Requirements จัดทำ TOR, เอกสารโครงการ และออกแบบ UX/UI รวมถึง Functional Requirements',
            'ประสานงานกับทีม Outsourced Developers ตั้งแต่ช่วงวางแผน พัฒนา เปิดใช้งาน จนถึงวันส่งมอบงานให้ลูกค้า',
            'จัดอบรม Onsite ที่ ETDA 2 รอบ (Admin Training และ Developer Training) ดูแลสถานที่ อุปกรณ์ และ Live Broadcast รวมถึงเตรียมเอกสารการเงิน (วางบิล ใบแจ้งหนี้ ใบเสร็จ) เสนอผู้บริหารอนุมัติ'
          ],
          result: 'ประสานงานโครงการจนเปิดใช้งาน จัดอบรม และส่งมอบงานให้ ETDA ได้ครบถ้วนตามแผนค่ะ',
          tags: ['Project Coordinator', 'ETDA', 'ETDA Testbed', 'TOR & UX/UI', 'Client Handover']
        }
      },
      {
        key: 'rabbit', span: 'span-6', category: 'fintech',
        en: {
          badge: 'FINANCE & INSURANCE', period: 'MAR 2021 - AUG 2021',
          title: 'Rabbit Finance (now Rabbit Care) | Auto Insurance & Sales Tools',
          summary: 'Product Owner at Rabbit Finance (later renamed Rabbit Care), working on auto-insurance products with Rabbit Care Broker Co., Ltd. alongside analytics, design, and engineering teams.',
          problem: 'Leadership needed better visibility into nationwide sales performance, while sales reps and call-center staff needed smoother tools for call recording and note-taking.',
          action: [
            'Collaborated with stakeholders, analytics, design, engineering, and user enablement teams in an Agile environment.',
            'Contributed to a backend executive dashboard for monitoring sales performance across Thailand.',
            'Gathered requirements directly from insurance sales staff and call-center users to support streamlined call-recording and note-taking tools.'
          ],
          result: 'Helped connect front-line telesales needs with product requirements and supported executive sales monitoring.',
          tags: ['Product Owner', 'Auto Insurance', 'Sales Dashboard', 'Call Center UX', 'Agile']
        },
        th: {
          badge: 'การเงิน & ประกันภัย', period: 'มี.ค. 2021 - ส.ค. 2021',
          title: 'Rabbit Finance (ปัจจุบันคือ Rabbit Care) | ระบบประกันรถยนต์ & Sales Tools',
          summary: 'ทำงานในตำแหน่ง Product Owner ที่ Rabbit Finance (ภายหลังเปลี่ยนชื่อเป็น Rabbit Care) ดูแลผลิตภัณฑ์ประกันรถยนต์ร่วมกับ Rabbit Care Broker และประสานงานทีมข้ามสายงานค่ะ',
          problem: 'ผู้บริหารต้องการติดตามยอดขายประกันได้สะดวกขึ้น ส่วนทีมขายและ Call Center ก็มีขั้นตอนการจดโน้ตและจัดการข้อมูลการโทรที่อยากให้คล่องตัวกว่าเดิม',
          action: [
            'ประสานงานกับทีม Business, Analytics, Design, Engineering และ User Enablement ในรูปแบบ Agile',
            'มีส่วนร่วมในการพัฒนา Backend Dashboard ให้ผู้บริหารติดตามผลการขายทั่วประเทศ',
            'ลงไปเก็บ Requirements จากพนักงานขายประกันและ Call Center โดยตรง เพื่อปรับปรุงเครื่องมือช่วยบันทึกการโทรและจดโน้ต'
          ],
          result: 'ช่วยเชื่อมโจทย์หน้างานของทีมขายให้กลายเป็นฟีเจอร์ที่ใช้งานได้จริง และสนับสนุนการติดตามยอดขายของผู้บริหารค่ะ',
          tags: ['Product Owner', 'ประกันรถยนต์', 'Sales Dashboard', 'Call Center UX', 'Agile']
        }
      },
      {
        key: 'spa', span: 'span-6', category: 'community',
        en: {
          badge: 'IT & TRAINING SUPPORT · 12+ YRS', period: 'NOV 2014 - PRESENT',
          title: 'Massage & Spa Club for Holistic Health Care',
          summary: 'Long-term IT & Training support for Thai traditional medicine and spa therapy education, combining e-learning support, job placement coordination, and English instruction.',
          problem: 'Learners needed dependable IT support for training and e-learning, practical English for international guests, and guidance into wellness careers.',
          action: [
            'Supported IT and technology infrastructure for in-person training courses and e-learning platforms.',
            'Assisted with job placement coordination connecting graduates with wellness industry opportunities.',
            'Taught English tailored for massage & spa professionals (starting at age 18), alongside photography, graphic design, and PR.'
          ],
          result: 'Helped learners build both practical and communication skills to create sustainable income in the wellness industry.',
          tags: ['IT Support', 'E-Learning', 'English Instruction', 'Job Placement', 'PR & Design']
        },
        th: {
          badge: 'งาน IT & งานสอน · กว่า 12 ปี', period: 'พ.ย. 2014 - ปัจจุบัน',
          title: 'ชมรมอาชีพนวดและสปาเพื่อส่งเสริมสุขภาพแบบองค์รวม',
          summary: 'ช่วยดูแลงานด้าน IT และการฝึกอบรมให้ชมรมฯ มาอย่างต่อเนื่องกว่า 12 ปี ทั้งระบบ E-Learning การประสานงานจัดหางาน และการสอนภาษาอังกฤษเฉพาะทางสายนวดและสปาค่ะ',
          problem: 'ผู้เรียนสายอาชีพนวดและสปาต้องการระบบช่วยเรียนออนไลน์ที่ใช้ง่าย ทักษะภาษาอังกฤษสำหรับสื่อสารกับลูกค้าต่างชาติ และช่องทางต่อยอดสู่การทำงานจริง',
          action: [
            'ดูแลระบบ IT สำหรับการอบรมหน้างานและแพลตฟอร์ม E-Learning ของชมรมฯ',
            'ช่วยประสานงานจัดหางาน (Job Placement) เชื่อมต่อผู้เรียนที่จบหลักสูตรกับสถานประกอบการ',
            'สอนภาษาอังกฤษพื้นฐานสำหรับพนักงานนวดและสปา (เริ่มสอนตั้งแต่อายุ 18) รวมถึงช่วยถ่ายภาพ ทำโปสเตอร์ และประชาสัมพันธ์'
          ],
          result: 'ช่วยสนับสนุนผู้เรียนให้มีทั้งทักษะอาชีพและภาษาอังกฤษ เพื่อนำไปต่อยอดสร้างรายได้ในสายงานสุขภาพได้อย่างต่อเนื่องค่ะ',
          tags: ['IT Support', 'E-Learning', 'สอนภาษาอังกฤษ', 'Job Placement', 'PR & Design']
        }
      }
    ];
    const GAME_PROJECTS = [
      {
        code: 'GAME 01 · IN DEVELOPMENT',
        gradient: 'linear-gradient(135deg, rgba(132,112,255,0.34), rgba(125,211,252,0.18), rgba(12,13,27,0.92))',
        icon: '🔤',
        en: {
          title: 'Fill a Word (Thai Edition)',
          status: 'In Active Development',
          desc: 'A Thai-language word puzzle game currently in development, focusing on engaging vocabulary mechanics, intuitive mobile-friendly UI, and combining modern development tools with AI-assisted workflows.',
          tags: ['Word Puzzle', 'Thai Edition', 'Game Design', 'AI-Assisted Dev']
        },
        th: {
          title: 'Fill a Word (Thai Edition)',
          status: 'อยู่ระหว่างการพัฒนา',
          desc: 'เกมปริศนาเติมคำภาษาไทยที่กำลังพัฒนา โดยเน้นการออกแบบระบบคำศัพท์ให้เล่นสนุก เข้าใจง่าย ใช้งานสะดวก และนำเทคโนโลยีหลากหลายมาประยุกต์ใช้ควบคู่กับเทคโนโลยี AI ในกระบวนการพัฒนา',
          tags: ['Word Puzzle', 'Thai Edition', 'Game Design', 'AI-Assisted Dev']
        }
      },
      {
        code: 'GAME 02 · IN DEVELOPMENT',
        gradient: 'linear-gradient(135deg, rgba(244,114,182,0.28), rgba(132,112,255,0.22), rgba(12,13,27,0.92))',
        icon: '🐾',
        en: {
          title: 'Tiny Paw Island',
          status: 'In Active Development',
          desc: 'A cozy island game project currently in development, exploring charming world-building, player progression loops, and applying product design alongside AI-assisted development tools.',
          tags: ['Cozy Island', 'World Building', 'Gameplay Systems', 'AI Workflow']
        },
        th: {
          title: 'Tiny Paw Island',
          status: 'อยู่ระหว่างการพัฒนา',
          desc: 'โปรเจกต์เกมแนวเกาะแสนอบอุ่นที่อยู่ระหว่างการพัฒนา เน้นการออกแบบบรรยากาศ ระบบการเล่น และประสบการณ์ผู้เล่น โดยนำเทคโนโลยีสมัยใหม่และ AI เข้ามาช่วยสนับสนุนการสร้างสรรค์',
          tags: ['Cozy Island', 'World Building', 'Gameplay Systems', 'AI Workflow']
        }
      },
      {
        code: 'GAME 03 · IN DEVELOPMENT',
        gradient: 'linear-gradient(135deg, rgba(253,230,138,0.24), rgba(110,231,183,0.16), rgba(12,13,27,0.92))',
        icon: '🏝️',
        url: 'https://kt-tech4.github.io/Forgotten-Island/about.html',
        en: {
          title: 'Forgotten Island',
          status: 'In Active Development',
          desc: 'An exploration-themed island game project currently in development, combining interactive systems, gameplay prototyping, and AI-assisted development using AI tools.',
          tags: ['Exploration', 'Prototyping', 'AI Tools']
        },
        th: {
          title: 'Forgotten Island',
          status: 'อยู่ระหว่างการพัฒนา',
          desc: 'โปรเจกต์เกมแนวผจญภัยและสำรวจเกาะที่อยู่ระหว่างการพัฒนา โดยผสมผสานการวางระบบเกม การทำ Prototype และการประยุกต์ใช้เครื่องมือ AI Tools ในกระบวนการพัฒนา',
          tags: ['Exploration', 'Prototyping', 'AI Tools']
        }
      }
    ];
    const DUAL_TIMELINE_DATA = [
      {
        year: '2022 - PRESENT',
        work: [
          {
            period: 'Feb 2022 - Present', org: 'Wansida Clinic',
            en: {
              role: 'Technology & Business Operations',
              bullets: [
                'Initially applied Product Owner skills and workflows to define requirements and coordinate development of a digital booking queue system.',
                'Expanded into broader business operations, client coordination, training, and representing Wansida Clinic at technology and wellness seminars.'
              ]
            },
            th: {
              role: 'Technology & Business Operations',
              bullets: [
                'ระยะแรกดูแลด้าน Technology โดยนำทักษะและกระบวนการทำงานแบบ Product Owner มาใช้ในการเก็บโจทย์ กำหนด Requirements และประสานงาน Developer เพื่อพัฒนาระบบจองคิวดิจิทัล',
                'ต่อมาขยายขอบเขตสู่การบริหารจัดการฝั่ง Business Operations ทั้งการประสานงานลูกค้า การฝึกอบรม และเป็นตัวแทนคลินิกเข้าร่วมงานสัมมนาด้าน Technology และ Wellness'
              ]
            }
          },
          {
            period: 'Aug 2022 - Jul 2023 (Full-Time · Night Shift)', org: 'Cfx.re Community (Public Town & RealPlay)',
            en: {
              role: 'Video Game Administrator & Community Manager',
              bullets: [
                'Worked full-time on the night shift to gain hands-on experience in the gaming industry, managing Discord communities, support tickets, in-game transactions, and social media content.',
                'Planned in-game events, resolved player conflicts, and coordinated server issues directly with developers.'
              ]
            },
            th: {
              role: 'Video Game Administrator & Community Manager',
              bullets: [
                'ปฏิบัติงานประจำในรอบกะกลางคืน (Night Shift) เพื่อสั่งสมประสบการณ์ตรงในอุตสาหกรรมเกม ดูแลคอมมูนิตี้บน Discord, บริหารจัดการ Ticket, ดูแลรายการธุรกรรมและคอนเทนต์โซเชียลมีเดีย',
                'วางแผนและจัดกิจกรรมภายในเกม แก้ไขปัญหาผู้เล่น และประสานงานด้านระบบเซิร์ฟเวอร์กับทีม Developer โดยตรง'
              ]
            }
          }
        ],
        growth: [
          {
            period: '2023 - Present', org: 'Department of Skill Development (Ministry of Labour)', badgeType: 'award',
            en: {
              role: 'National Skill Standard Testing Examiner (3 Fields)',
              bullets: [
                'Officially appointed examiner in 3 fields: Generative AI (Level 2), Thai Massage (Level 1 & 2), and Western Spa Massage (Level 1).',
                'Participate as a skill standard testing committee member when assigned.'
              ]
            },
            th: {
              role: 'ผู้ทดสอบมาตรฐานฝีมือแรงงาน (3 สาขา)',
              bullets: [
                'ได้รับการแต่งตั้งอย่างเป็นทางการจากกรมพัฒนาฝีมือแรงงาน ใน 3 สาขา ได้แก่ Generative AI ระดับ 2, พนักงานนวดไทย ระดับ 1-2 และนักส่งเสริมสุขภาพแบบองค์รวม สปาตะวันตก ระดับ 1',
                'ปฏิบัติหน้าที่กรรมการคุมสอบและประเมินมาตรฐานฝีมือแรงงานตามที่หน่วยงานมอบหมาย'
              ]
            }
          },
          {
            period: '2022 - Present', org: 'External Trainer (Computer & Digital Tech)', badgeType: 'award',
            en: {
              role: 'Official External Trainer, DSD',
              bullets: [
                'Officially registered under the Department of Skill Development as an external trainer in Computer & Digital Technology across provincial skill development institutes.'
              ]
            },
            th: {
              role: 'วิทยากรบุคคลภายนอก กรมพัฒนาฝีมือแรงงาน',
              bullets: [
                'ได้รับการขึ้นทะเบียนเป็นวิทยากรบุคคลภายนอกอย่างเป็นทางการตั้งแต่ปี 2022 ในหมวดคอมพิวเตอร์และเทคโนโลยีดิจิทัล ปฏิบัติหน้าที่ถ่ายทอดความรู้ให้สถาบันพัฒนาฝีมือแรงงานในจังหวัดต่างๆ'
              ]
            }
          },
          {
            period: 'Ongoing', org: 'Independent Game Development (3 Active Titles)', badgeType: 'growth',
            en: {
              role: 'Game Design & AI-Assisted Development',
              bullets: [
                'Currently developing 3 games using modern technologies alongside AI: 1. Fill a Word (Thai Edition), 2. Tiny Paw Island, and 3. Forgotten Island.'
              ]
            },
            th: {
              role: 'พัฒนาเกมอิสระ (3 โปรเจกต์ที่กำลังพัฒนา)',
              bullets: [
                'ปัจจุบันมีเกมที่อยู่ภายใต้การพัฒนา 3 เกม ได้แก่ 1. Fill a Word (Thai Edition), 2. Tiny Paw Island และ 3. Forgotten Island โดยประยุกต์ใช้เทคโนโลยีต่างๆ ควบคู่กับเทคโนโลยี AI ในการพัฒนา'
              ]
            }
          }
        ]
      },
      {
        year: '2021 - 2022',
        work: [
          {
            period: 'Nov 2021 - Jan 2022', org: 'HODCOT Co., Ltd. | Client Project: AIS (RSP)',
            en: {
              role: 'Business Analyst (Real-time Sales Performance)',
              bullets: [
                'Conducted Impact Analysis and Requirement Documentation for AIS\'s Real-time Sales Performance (RSP) system covering Topup, Prepaid, Postpaid, VAS (Value-Added Services), and FBB (AIS Fibre Broadband).',
                'Analyzed transaction data reconciliation between EasyApp (dealer sales app), ROM (Retail Order Management), and mPAY (payment system), plus Dashboard, ARS View (MyGoal sales target screen), and commission calculation specs.'
              ]
            },
            th: {
              role: 'Business Analyst (โครงการ AIS Real-time Sales Performance - RSP)',
              bullets: [
                'วิเคราะห์ผลกระทบของระบบ (Impact Analysis) และจัดทำเอกสาร Requirement สำหรับระบบติดตามผลการขายแบบเรียลไทม์ (RSP) ของ AIS ครอบคลุมบริการเติมเงิน (Topup), ระบบเติมเงิน (Prepaid), รายเดือน (Postpaid), บริการเสริม (VAS) และอินเทอร์เน็ตบ้านไฟเบอร์ (FBB)',
                'วิเคราะห์เงื่อนไขการตรวจสอบและเทียบข้อมูลธุรกรรม (Data Reconciliation) ระหว่างแอปขายของตัวแทนจำหน่าย (EasyApp), ระบบจัดการคำสั่งซื้อหน้าร้าน (ROM) และระบบชำระเงิน (mPAY) รวมถึงสเปกหน้าจอ Dashboard, หน้าจอติดตามเป้าหมายการขาย (ARS View / MyGoal) และการคำนวณค่าคอมมิชชัน'
              ]
            }
          },
          {
            period: 'Mar 2021 - Aug 2021', org: 'Rabbit Finance (now Rabbit Care)',
            en: {
              role: 'Product Owner',
              bullets: [
                'Worked on auto-insurance products with Rabbit Care Broker and contributed to an executive sales monitoring dashboard.',
                'Gathered requirements from insurance sales staff and call-center teams to improve call-recording and note-taking workflows.'
              ]
            },
            th: {
              role: 'Product Owner',
              bullets: [
                'ดูแลการพัฒนาผลิตภัณฑ์ประกันภัยรถยนต์ร่วมกับ Rabbit Care Broker และมีส่วนร่วมพัฒนา Backend Dashboard สำหรับติดตามยอดขายของผู้บริหาร',
                'รวบรวม Requirements จากทีมขายประกันและ Call Center เพื่อปรับปรุงเครื่องมือบันทึกการสนทนาและจดบันทึกข้อมูลให้คล่องตัวขึ้น'
              ]
            }
          },
          {
            period: 'Jan 2021 - Mar 2021', org: 'Finema | Client Project: ETDA',
            en: {
              role: 'Project Coordinator',
              bullets: [
                'Coordinated delivery of a Social Media Mobile Application for ETDA: client meetings, TOR, UX/UI, outsourced dev coordination, 2 onsite trainings, and project financial documentation.'
              ]
            },
            th: {
              role: 'Project Coordinator',
              bullets: [
                'ประสานงานโครงการ Social Media Mobile Application สำหรับ ETDA ครอบคลุมการจัดประชุมลูกค้า, เก็บ Requirements, จัดทำ TOR, ออกแบบ UX/UI, ประสานทีม Outsourced Developers, จัดอบรม Onsite 2 รอบ และจัดทำเอกสารการเงินโครงการ'
              ]
            }
          }
        ],
        growth: [
          {
            period: 'Apr 2020 - 2023', org: 'Twitch, YouTube & Facebook Live', badgeType: 'growth',
            en: {
              role: 'Tech & Gaming Streamer (Part-Time)',
              bullets: [
                'Ran a multi-platform live streaming channel covering technology and gaming, expanding from Facebook and YouTube to Twitch in 2022.'
              ]
            },
            th: {
              role: 'Tech & Gaming Streamer',
              bullets: [
                'จัดทำช่อง Live Streaming ด้านเทคโนโลยีและเกมควบคู่นอกเวลางาน โดยเริ่มต้นบน Facebook และ YouTube ก่อนขยายมาเป็นช่องหลักบน Twitch ในปี 2022'
              ]
            }
          }
        ]
      },
      {
        year: '2020',
        work: [
          {
            period: 'Jul 2020 - Mar 2021', org: 'Finema',
            en: {
              role: 'Product Owner & Business Analyst',
              bullets: [
                'Worked on Blockchain-based Digital Identity products including Verifined (e-KYC) and E-Cert, serving both public-sector (government) and private-sector enterprise clients.'
              ]
            },
            th: {
              role: 'Product Owner & Business Analyst',
              bullets: [
                'ปฏิบัติงานในสตาร์ทอัพสาย Blockchain ดูแลทั้งผลิตภัณฑ์ Digital Identity ของบริษัท (Verifined e-KYC และ E-Cert) และงานพัฒนาซอฟต์แวร์สำหรับลูกค้าทั้งภาครัฐและเอกชน'
              ]
            }
          }
        ],
        growth: [
          {
            period: 'Apr 2020', org: 'Launched Live Streaming Channel', badgeType: 'growth',
            en: {
              role: 'Content Creator · Tech & Gaming',
              bullets: [
                'Started live streaming on April 20, 2020 to share technology topics and build an interactive gaming community.'
              ]
            },
            th: {
              role: 'เริ่มต้นช่องไลฟ์สตรีม Tech & Gaming',
              bullets: [
                'เริ่มต้นทำช่อง Live Streaming เมื่อวันที่ 20 เมษายน 2020 เพื่อถ่ายทอดเนื้อหาด้านเทคโนโลยีและสร้างคอมมูนิตี้ผู้เล่นเกม'
              ]
            }
          }
        ]
      },
      {
        year: '2019 - 2020',
        work: [
          {
            period: 'Sep 2019 - Jun 2020', org: 'Efficient dot GURU (Scion Group)',
            en: {
              role: 'Full Stack Developer -> Product Owner',
              bullets: [
                'Started as Full Stack Dev building internal systems, then promoted to PO working closely with enterprise clients (including a workshop with Toyota Buzz) on telecom cost management.'
              ]
            },
            th: {
              role: 'Full Stack Developer -> Product Owner',
              bullets: [
                'บริษัทในเครือ Scion เริ่มต้นในตำแหน่ง Full Stack Developer พัฒนาระบบภายในองค์กร ก่อนได้รับการเลื่อนตำแหน่งเป็น Product Owner ประสานงานลูกค้าองค์กรและร่วมจัด Workshop กับ Toyota Buzz ด้านการบริหารจัดการต้นทุนโทรคมนาคม'
              ]
            }
          },
          {
            period: 'Jun 2019 - Sep 2019', org: 'Penguin Digital',
            en: {
              role: 'Full Stack Developer',
              bullets: [
                'Subsidiary of the Penguin group; developed and maintained real estate project websites, hosting, wireframes, databases, and SEO.'
              ]
            },
            th: {
              role: 'Full Stack Developer',
              bullets: [
                'บริษัทในเครือ Penguin รับผิดชอบพัฒนาและดูแลเว็บไซต์โครงการอสังหาริมทรัพย์ ตั้งแต่การวางโครงสร้าง Wireframe, เขียนโค้ด, จัดการฐานข้อมูล, โฮสติ้ง ไปจนถึงการปรับแต่ง SEO'
              ]
            }
          }
        ],
        growth: [
          {
            period: '2019 - 2024', org: 'Trainer, MC & Wellness Certifications', badgeType: 'award',
            en: {
              role: 'Cross-Disciplinary Upskilling',
              bullets: [
                'Completed Training Officer, Professional MC (Basic & Advanced), Professional Barista & Bartender, UX/UI, NVIDIA AI for All, and BOI AI for Drones/Robots/IoT.'
              ]
            },
            th: {
              role: 'การอบรมและพัฒนาทักษะข้ามสายงาน',
              bullets: [
                'ผ่านหลักสูตรเจ้าหน้าที่ฝึกอบรม, พิธีกรมืออาชีพ (ขั้นต้นและขั้นสูง), บาริสต้าและบาร์เทนเดอร์มืออาชีพ, UX/UI Design, NVIDIA AI for All และหลักสูตร AI Programming (BOI)'
              ]
            }
          }
        ]
      },
      {
        year: '2014 - 2018',
        work: [
          {
            period: 'Jun 2018 - Aug 2018', org: 'Datapro Computer Systems Co., Ltd. (DCS)',
            en: {
              role: 'Security Engineer Intern',
              bullets: [
                'Proactively sought an optional internship gaining hands-on exposure to VMware ESXi, Active Directory, Mail/Web/FTP servers, Firewall, Network Systems, and Trend Micro.'
              ]
            },
            th: {
              role: 'Security Engineer Intern',
              bullets: [
                'สมัครเข้าฝึกงานสาย Network & Security เพิ่มเติมด้วยตนเอง ได้ลงมือปฏิบัติงานจริงกับระบบ VMware ESXi, Active Directory, Mail/Web/FTP Server, Firewall, ระบบเครือข่าย และผลิตภัณฑ์ Trend Micro'
              ]
            }
          }
        ],
        growth: [
          {
            period: '2015 - 2018', org: 'KMITL (B.Sc. Information Technology)', badgeType: 'award',
            en: {
              role: 'Quota Admission (Science Talent Type 2) · Network & Systems',
              bullets: [
                'Admitted via Quota / Portfolio Admission (Science Talent Type 2, IT KMITL 2015). Graduation project: Wireless Network Positioning using RSSI and ED.',
                'Campus leadership: President of Inphonic Music Club, Head of Parade (Kaesad Game), U-League Esport Staff, Volunteer Building Camps.'
              ]
            },
            th: {
              role: 'ป.ตรี IT สจล. รอบโควต้า (ความสามารถพิเศษวิทยาศาสตร์ ประเภท 2)',
              bullets: [
                'เข้าศึกษาผ่านรอบโควต้ายื่นพอร์ตโฟลิโอ ประเภทความสามารถพิเศษทางวิทยาศาสตร์ ประเภท 2 สาขา IT ปี 2558 แขนง Network & Systems และจัดทำโครงงานจบเรื่อง Wireless Network Positioning (RSSI & ED)',
                'บทบาทกิจกรรมมหาวิทยาลัย: ประธานชมรมดนตรี Inphonic, หัวหน้าขบวนพาเหรดกีฬาแสดเกมส์, สตาฟท์ U-League Esport และค่ายอาสาสร้างอาคารเรียน'
              ]
            }
          },
          {
            period: 'Present', org: 'Wansida Skill Standard Testing Center', badgeType: 'award',
            en: {
              org: 'Wansida Skill Standard Testing Center',
              role: 'Information Technology Officer & E-Testing System Administrator',
              bullets: [
                'Private National Skill Standard Testing Center officially licensed by the Department of Skill Development, Ministry of Labour.',
                'Manage all IT operations within the center, oversee the electronic testing platform (E-Testing System), and serve as the center\'s system administrator.'
              ]
            },
            th: {
              org: 'ศูนย์ทดสอบมาตรฐานฝีมือแรงงานวรรษิดา',
              role: 'เจ้าหน้าที่ฝ่ายสารสนเทศ และผู้ดูแลระบบ (Admin)',
              bullets: [
                'ศูนย์ทดสอบมาตรฐานฝีมือแรงงานเอกชนที่ได้รับอนุญาตจัดตั้งอย่างถูกต้องตามกฎหมายจากกรมพัฒนาฝีมือแรงงาน กระทรวงแรงงาน',
                'รับผิดชอบงานด้านเทคโนโลยีสารสนเทศทั้งหมดภายในศูนย์ ควบคุมและดูแลระบบการทดสอบด้วยวิธีการทางอิเล็กทรอนิกส์ (E-Testing System) พร้อมทำหน้าที่ผู้ดูแลระบบ (Admin) ของศูนย์ทดสอบฯ'
              ]
            }
          },
          {
            period: 'Nov 2014 - Present', org: 'Massage & Spa Club for Holistic Health Care', badgeType: 'growth',
            en: {
              org: 'Massage & Spa Club for Holistic Health Care',
              role: 'IT Specialist & English Instructor (12+ yrs)',
              bullets: [
                'Supported IT, e-learning, job placement, and taught English for massage & spa learners since age 18.'
              ]
            },
            th: {
              org: 'ชมรมอาชีพนวด และสปา เพื่อส่งเสริมสุขภาพแบบองค์รวม',
              role: 'IT Support & ครูสอนภาษาอังกฤษ (12+ ปี)',
              bullets: [
                'สนับสนุนงานด้าน IT, ระบบ E-Learning, การประสานงานจัดหางาน และสอนภาษาอังกฤษเฉพาะทางสำหรับพนักงานนวดและสปามาตั้งแต่อายุ 18 ปี'
              ]
            }
          }
        ]
      }
    ];
    const EVENTS_ARCHIVE = [
      { cat: 'industry', icon: '🏛️', color: '#7DD3FC', tag: 'FEB 2021 · ETDA', en: { title: 'ETDA Testbed Seminar #1 (Medical e-Document)', desc: 'Participated in the ETDA Testbed seminar (Ministry of Digital Economy and Society) on using electronic documents for medical reimbursement workflows.' }, th: { title: 'สัมมนา ETDA Testbed ครั้งที่ 1 (เอกสารอิเล็กทรอนิกส์ทางการแพทย์)', desc: 'เข้าร่วมงานสัมมนา ETDA Testbed กระทรวงดิจิทัลฯ เรื่องการใช้เอกสารอิเล็กทรอนิกส์สำหรับกระบวนการเบิกค่ารักษาพยาบาล (25 ก.พ. 2564)' } },
      { cat: 'industry', icon: '📊', color: '#FDE68A', tag: 'NOV 2021 - JAN 2022 · AIS', en: { title: 'AIS Real-time Sales Performance (RSP)', desc: 'Business Analyst conducting Impact Analysis, Requirement Documentation, and EasyApp vs. ROM/mPAY transaction reconciliation across Topup, Prepaid, Postpaid, VAS, and FBB.' }, th: { title: 'โครงการ AIS Real-time Sales Performance (RSP)', desc: 'งานวิเคราะห์ผลกระทบ (Impact Analysis), จัดทำเอกสาร Requirement และเทียบข้อมูลธุรกรรมระหว่าง EasyApp, ROM และ mPAY ครอบคลุม Topup, Prepaid, Postpaid, VAS และ FBB' } },
      { cat: 'industry', icon: '📱', color: '#6EE7B7', tag: '2021 · FINEMA / ETDA', en: { title: 'ETDA Onsite Admin & Developer Trainings', desc: 'Coordinated and hosted 2 onsite training sessions at ETDA (Admin Training & Developer Training) with live broadcast and full handover documentation.' }, th: { title: 'จัดอบรม Onsite (Admin & Developer) ที่ ETDA', desc: 'วางแผนและจัดอบรมหน้างานที่ ETDA 2 รอบ พร้อมดูแลระบบ Live Broadcast และการส่งมอบโครงการ Mobile Application' } },

      { cat: 'training', icon: '🎤', color: '#F472B6', tag: 'DSD · MINISTRY OF LABOUR', en: { title: 'Professional Trainer & Provincial DSD Workshops', desc: 'Appointed External Trainer delivering workshops and skill standard trainings across provinces including Trat and Pathum Thani under the Department of Skill Development.' }, th: { title: 'วิทยากรมืออาชีพ & งานอบรมกรมพัฒนาฝีมือแรงงาน', desc: 'ลงพื้นที่สอนและร่วมอบรมมาตรฐานฝีมือแรงงานในหลายจังหวัด เช่น จ.ตราด และ จ.ปทุมธานี ภายใต้กรมพัฒนาฝีมือแรงงาน' } },
      { cat: 'training', icon: '🌿', color: '#6EE7B7', tag: '2015 - PRESENT', en: { title: 'Spa Staff Training (AEC Tourism) & English for Spa', desc: 'Delivered hospitality & English instruction workshops (including Ratchaburi, Apr 2015) preparing massage and spa staff for international clients.' }, th: { title: 'Spa Staff Training (AEC Tourism) & สอนภาษาอังกฤษสายสปา', desc: 'โครงการอบรมพัฒนาทักษะสตาฟท์สายสปาเพื่อการท่องเที่ยวอาเซียน และสอนภาษาอังกฤษสำหรับพนักงานนวดและสปา (ตั้งแต่ เม.ย. 2015)' } },

      { cat: 'esport', icon: '🎮', color: '#FDE68A', tag: 'ESPORT OPS', en: { title: 'U-League Esport Staff', desc: 'Staffed and coordinated university-level esports tournaments, gaining hands-on experience in live gaming event operations.' }, th: { title: 'สตาฟท์จัดแข่ง U-League Esport', desc: 'ร่วมทำงานเบื้องหลังและประสานงานการแข่งขันอีสปอร์ตระดับมหาวิทยาลัย' } },

      { cat: 'university', icon: '💻', color: '#A598FF', tag: 'KMITL · IT', en: { title: 'IT CAMP 12 & IT3K Inter-University Events', desc: 'Mentored high school students at KMITL IT CAMP 12 and collaborated across the 3 King Mongkut\'s universities in IT3K events.' }, th: { title: 'ค่าย IT CAMP 12 & กิจกรรมเชื่อมสัมพันธ์ IT3K', desc: 'เป็นพี่ค่ายดูแลและถ่ายทอดความรู้ให้น้องๆ มัธยมในค่าย IT CAMP 12 และร่วมจัดกิจกรรมคณะไอที 3 พระจอมเกล้า (IT3K)' } },
      { cat: 'university', icon: '🎸', color: '#F472B6', tag: 'KMITL · LEADERSHIP', en: { title: 'President of Inphonic Music Club & Kaesad Game', desc: 'Led Inphonic Music Club as President, performed live music, and served as Head of Parade for KMITL Kaesad Game 2016.' }, th: { title: 'ประธานชมรมดนตรี Inphonic & หัวหน้าขบวนกีฬาแสด', desc: 'ดำรงตำแหน่งประธานชมรมดนตรี Inphonic, นักร้องของชมรม และหัวหน้าขบวนพาเหรดงานกีฬาแสดเกมส์ 2016' } },

      { cat: 'mv', icon: '🎬', color: '#F472B6', tag: 'PRODUCTION', en: { title: 'Music Video (MV) Production', desc: 'Experience as a supporting actor and behind-the-scenes crew member on a Music Video production.' }, th: { title: 'งานถ่ายทำ MV (Music Video)', desc: 'ประสบการณ์การเป็นนักแสดงประกอบ และทำงานเบื้องหลังกองถ่ายทำมิวสิกวิดีโอ' } },

      { cat: 'volunteer', icon: '🏫', color: '#6EE7B7', tag: 'VOLUNTEER', en: { title: 'School Building Volunteer Camps & Community Outreach', desc: 'Joined rural school building volunteer camps (Year 2 & Year 4, Ban Khun Huai Mae Tho School) and local community events.' }, th: { title: 'ค่ายอาสาสร้างโรงเรียน & กิจกรรมชุมชน', desc: 'ร่วมออกค่ายอาสาพัฒนาสร้างอาคารเรียนในพื้นที่ห่างไกล (ปี 2 & ปี 4 รร.บ้านขุนห้วยแม่ท้อ) รวมถึงกิจกรรมชุมชนและวันเด็ก' } }
    ];
    const SERVICES_DATA = [
      {
        spec: 'Expertise / Product & Project',
        en: { badge: '01 · PRODUCT & PROJECT', title: 'Product & Project Management', desc: 'Applying Product Owner practices to understand business needs, define requirements, coordinate developers, and follow projects through delivery.', forVal: 'Product teams, SMEs & digital projects', lenVal: 'Depends on project scope', engVal: 'Full-Time / Project-Based' },
        th: { badge: '01 · PRODUCT & PROJECT', title: 'Product & Project Management', desc: 'นำประสบการณ์สาย Product Owner และ Project Coordinator มาช่วยเก็บโจทย์ วาง Requirements ประสานงานทีมพัฒนา และติดตามงานจนส่งมอบได้จริงค่ะ', forVal: 'ทีม Product, ธุรกิจ และโปรเจกต์พัฒนาระบบ', lenVal: 'ขึ้นอยู่กับขอบเขตงาน', engVal: 'Full-Time / รายโปรเจกต์' }
      },
      {
        spec: 'Expertise / Generative AI & Training',
        en: { badge: '02 · GENERATIVE AI & TRAINING', title: 'Generative AI Training & Skills Assessment', desc: 'Hands-on training and skills testing informed by real daily AI use and official appointment as National Skill Standard Testing Examiner (Generative AI Level 2) & DSD External Trainer.', forVal: 'Organizations, institutes & learners', lenVal: 'Depends on course or assignment', engVal: 'Trainer / Skills Examiner' },
        th: { badge: '02 · GENERATIVE AI & TRAINING', title: 'วิทยากร Generative AI & ผู้ทดสอบมาตรฐานฯ', desc: 'งานสอนและประเมินทักษะด้านคอมพิวเตอร์และ Generative AI จากการใช้งานจริง ควบคู่กับบทบาทผู้ทดสอบมาตรฐานฝีมือแรงงาน ระดับ 2 และวิทยากรบุคคลภายนอกกรมพัฒนาฝีมือแรงงานค่ะ', forVal: 'องค์กร, สถาบันฝึกอบรม และผู้เรียน', lenVal: 'ขึ้นอยู่กับหลักสูตรหรือภารกิจ', engVal: 'วิทยากร / ผู้ทดสอบมาตรฐานฯ' }
      },
      {
        spec: 'Expertise / BA & Game Operations',
        en: { badge: '03 · BA & GAME OPS', title: 'Business Analysis, Community & Game Projects', desc: 'Clarifying workflows, documenting functional requirements, managing online gaming communities, and collaborating on indie/AI-assisted game development.', forVal: 'Tech teams & gaming projects', lenVal: 'Depends on project scope', engVal: 'Full-Time / Collaboration' },
        th: { badge: '03 · BA & GAME OPS', title: 'Business Analysis & งานสายเกม / คอมมูนิตี้', desc: 'วิเคราะห์ขั้นตอนการทำงาน จัดทำ Requirements รวมถึงงานดูแลคอมมูนิตี้เกมและการร่วมพัฒนาโปรเจกต์เกมด้วยกระบวนการสมัยใหม่ค่ะ', forVal: 'ทีมพัฒนาซอฟต์แวร์ และโปรเจกต์สายเกม', lenVal: 'ขึ้นอยู่กับขอบเขตงาน', engVal: 'Full-Time / ร่วมพัฒนาโปรเจกต์' }
      }
    ];
    const RECOMMENDATIONS = [
      {
        initials: 'PO', grad: 'linear-gradient(135deg,#8470FF,#5B46E8)',
        name: 'Piyapa Opaspun', title: 'Product Owner at Blockfint · Aug 2024',
        en: 'I had the pleasure of working alongside Kittiya during our time at university, where her creative thinking and problem-solving abilities always stood out. As a Product Owner, Kittiya successfully brought new products to market and worked seamlessly with cross-functional teams. Her technical proficiency, spanning from full-stack development to security engineering, makes her truly versatile.',
        th: 'มีโอกาสร่วมงานกับกฤตติยาตั้งแต่สมัยเรียนมหาวิทยาลัย ซึ่งความคิดสร้างสรรค์และทักษะการแก้ปัญหาของเธอโดดเด่นเสมอ ในฐานะ Product Owner เธอสามารถนำโปรดักต์ใหม่ออกสู่ตลาดและทำงานร่วมกับทีมข้ามสายงานได้อย่างราบรื่น ความเข้าใจด้านเทคนิคที่ครอบคลุมตั้งแต่ Full-Stack Development ไปจนถึง Security Engineering ทำให้เธอปรับตัวและรับมือกับงานได้หลากหลายมากค่ะ'
      },
      {
        initials: 'SO', grad: 'linear-gradient(135deg,#A598FF,#6366F1)',
        name: 'Sutita Osathanugrah', title: 'MSc Advanced CS: AI, Univ. of Manchester',
        en: 'I worked with Kittiya during my internship at Datapro Computer Systems. She is a very outgoing and personable coworker who is attentive to details. The scope of her knowledge in her field and bright personality makes her standout as a key team member. I highly recommend her for any future roles, as she is an ambitious and conscientious person.',
        th: 'เคยร่วมงานกับกฤตติยาตอนฝึกงานที่ Datapro Computer Systems เธอเป็นเพื่อนร่วมงานที่อัธยาศัยดี เข้ากับคนง่าย และใส่ใจในรายละเอียด ความรู้ในสายงานรวมถึงบุคลิกที่สดใสทำให้เธอโดดเด่นในฐานะสมาชิกสำคัญของทีม ขอแนะนำเธอสำหรับทุกบทบาทในอนาคต เพราะเธอเป็นคนมีความตั้งใจและรับผิดชอบสูงมากค่ะ'
      },
      {
        initials: 'PK', grad: 'linear-gradient(135deg,#7C6BF5,#93B4FF)',
        name: 'Peerapark Kosolsombatnont', title: 'Master Student / Ex-Accenture · Aug 2021',
        en: 'She has such a high energy personality, always active all the time and seeking a good opportunity. She barely said things are hard; she is more like focusing on solving problems more than looking at things as obstacles. If you get an opportunity to work with her, I\'m sure that you will get such good energy around you.',
        th: 'เธอเป็นคนพลังบวกสูงมาก กระตือรือร้นอยู่ตลอดเวลาและมองหาโอกาสดีๆ อยู่เสมอ แทบไม่เคยบ่นว่าอะไรยากเลย แต่จะโฟกัสที่การแก้ปัญหามากกว่ามองว่าเป็นอุปสรรค ถ้าคุณมีโอกาสได้ร่วมงานกับเธอ รับรองว่าจะได้รับพลังงานดีๆ รอบตัวแน่นอนครับ'
      },
      {
        initials: 'NU', grad: 'linear-gradient(135deg,#6366F1,#818CF8)',
        name: 'Nichamon Uraisriphong', title: 'Senior Product Owner Specialist at ttb bank',
        en: 'Kathy is the one who is familiar with the agile methodology and works in fast-paced environments. She is always responsible with her assignment tasks and driving the task done. Moreover, she is so lovely and a very active person.',
        th: 'เคธคุ้นเคยกับการทำงานแบบ Agile และปรับตัวได้ดีในสภาพแวดล้อมที่ทำงานรวดเร็ว เธอรับผิดชอบงานที่ได้รับมอบหมายและผลักดันให้งานเสร็จลุล่วงเสมอ นอกจากนี้ยังเป็นคนน่ารักและกระตือรือร้นมากค่ะ'
      },
      {
        initials: 'JC', grad: 'linear-gradient(135deg,#8470FF,#93B4FF)',
        name: 'Jirawan Chuapradit', title: 'Senior Software Engineer at Bitkub (Ex-KBTG)',
        en: 'I currently work as a Software Engineer at KBTG (and Senior Software Engineer at Bitkub). I have known Ms. Kittiya Asaisart for more than five years since participating in a college club together. When I was a freshman, she improved my social skills and supported the team with genuine warmth and dedication.',
        th: 'รู้จักกับคุณกฤตติยา อาศัยศาสน์ มามากกว่า 5 ปีตั้งแต่ทำกิจกรรมชมรมในมหาวิทยาลัยด้วยกัน ตอนที่ผมยังเป็นน้องใหม่ เธอช่วยพัฒนาทักษะการเข้าสังคมและสนับสนุนทีมด้วยความอบอุ่นและความทุ่มเทอย่างจริงใจครับ'
      },
      {
        initials: 'CC', grad: 'linear-gradient(135deg,#5B46E8,#A598FF)',
        name: 'Chatchai Chanveji', title: 'Digital Identity, Healthcare & Travel Entrepreneur',
        en: 'Working with Kittiya has provided me such an experience to understand the way business analysis and project management look like. I can recommend that Kittiya has such a strong knowledge and understanding of these roles. She is an optimistic person and hard working. Keep walking, Kittiya!',
        th: 'การได้ทำงานร่วมกับกฤตติยาทำให้เห็นภาพชัดเจนว่างาน Business Analysis และ Project Management ที่ดีควรเป็นอย่างไร ขอยืนยันว่าเธอมีความรู้ความเข้าใจในบทบาทเหล่านี้อย่างแข็งแรง เป็นคนมองโลกในแง่ดีและขยันมาก สู้ต่อไปนะกฤตติยา!'
      }
    ];
    const AWARDS_DATA = [
      {
        icon: '🚀', color: '#F472B6', span: 'span-6',
        en: {
          badge: 'COMPETITION · TOP 30 FINALIST', period: '2026',
          title: 'Top 30 Finalist - AI Game Accelerator (AI & Robotics Hackathon 2026)',
          desc: 'Selected among the Top 30 Finalists in the AI Game Accelerator competition at AI & Robotics Hackathon 2026, and invited to showcase game projects at the event.'
        },
        th: {
          badge: 'การแข่งขัน · รอบ 30 ทีมสุดท้าย', period: '2026',
          title: 'รอบ 30 ทีมสุดท้าย - AI Game Accelerator (AI & Robotics Hackathon 2026)',
          desc: 'ผ่านเข้ารอบ 30 ทีมสุดท้ายในการแข่งขัน AI Game Accelerator ภายในงาน AI & Robotics Hackathon 2026 และได้รับเชิญให้ร่วมจัดแสดงผลงานเกมภายในงาน'
        }
      },
      {
        icon: '🏆', color: '#FDE68A', span: 'span-6',
        en: {
          badge: 'COMPETITION AWARD · KMITL', period: 'CAPSTONE PROJECT',
          title: '1st Runner-Up Award - Smart City Management Scenario',
          desc: 'Awarded 1st Runner-Up in the Capstone Project competition (Smart City Management Scenario) during Bachelor of Science in Information Technology studies at KMITL.'
        },
        th: {
          badge: 'รางวัลการแข่งขัน · สจล.', period: 'CAPSTONE PROJECT',
          title: 'รางวัลรองชนะเลิศอันดับ 1 - Capstone Project: Smart City Management Scenario',
          desc: 'ได้รับรางวัลรองชนะเลิศอันดับ 1 จากการแข่งขันโครงงาน Capstone Project ในหัวข้อ Smart City Management Scenario ระหว่างศึกษาในคณะเทคโนโลยีสารสนเทศ สจล.'
        }
      },
      {
        icon: '🎓', color: '#7DD3FC', span: 'span-6',
        en: {
          badge: 'ACADEMIC HONOR · QUOTA ADMISSION', period: '2015 (B.E. 2558)',
          title: 'Science Talent (Type 2) Quota Admission, IT KMITL',
          desc: 'Selected via Portfolio / Quota Admission under the Science Talent (Type 2) category for Information Technology at King Mongkut\'s Institute of Technology Ladkrabang.'
        },
        th: {
          badge: 'เกียรติประวัติด้านวิชาการ · รอบโควต้า', period: 'พ.ศ. 2558 (2015)',
          title: 'โควต้าความสามารถพิเศษทางวิทยาศาสตร์ ประเภท 2 สาขา IT สจล.',
          desc: 'ผ่านการคัดเลือกเข้าศึกษาต่อระดับปริญญาตรีในคณะเทคโนโลยีสารสนเทศ สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง ผ่านรอบโควต้ายื่นพอร์ตโฟลิโอ ความสามารถพิเศษทางวิทยาศาสตร์ ประเภท 2'
        }
      },
      {
        icon: '🏅', color: '#A598FF', span: 'span-6',
        en: {
          badge: 'OFFICIAL NATIONAL APPOINTMENT', period: '2023 - PRESENT',
          title: 'National Skill Standard Testing Examiner (3 Fields)',
          desc: 'Officially appointed by the Department of Skill Development, Ministry of Labour in Generative AI (Level 2), Thai Massage (Level 1-2), and Western Spa Massage (Level 1).'
        },
        th: {
          badge: 'การแต่งตั้งระดับประเทศ', period: '2023 - ปัจจุบัน',
          title: 'ผู้ทดสอบมาตรฐานฝีมือแรงงานแห่งชาติ (3 สาขา)',
          desc: 'ได้รับการแต่งตั้งอย่างเป็นทางการจากกรมพัฒนาฝีมือแรงงาน กระทรวงแรงงาน ในสาขา Generative AI ระดับ 2, พนักงานนวดไทย ระดับ 1-2 และสปาตะวันตก ระดับ 1'
        }
      },
      {
        icon: '🎖️', color: '#6EE7B7', span: 'span-6',
        en: {
          badge: 'MINISTRY OF LABOUR · DSD', period: '2022 - PRESENT',
          title: 'Official External Trainer (Computer & Digital Tech)',
          desc: 'Selected and registered centrally as an Official External Trainer under the Department of Skill Development in Computer and Digital Technology.'
        },
        th: {
          badge: 'กรมพัฒนาฝีมือแรงงาน', period: '2022 - ปัจจุบัน',
          title: 'วิทยากรบุคคลภายนอกอย่างเป็นทางการ (หมวดดิจิทัล)',
          desc: 'ได้รับการคัดเลือกและขึ้นทะเบียนเป็นวิทยากรบุคคลภายนอกของกรมพัฒนาฝีมือแรงงาน ในหมวดคอมพิวเตอร์และเทคโนโลยีดิจิทัล'
        }
      },
      {
        icon: '⭐', color: '#F9A8D4', span: 'span-6',
        en: {
          badge: 'PROFESSIONAL QUALIFICATION · TPQI', period: '2023',
          title: 'TPQI Professional Qualification Level 4 & Level 5',
          desc: 'Certified by the Thailand Professional Qualification Institute (TPQI) in Nuad Thai Practitioner Level 4 and Level 5, alongside BOI Advanced AI Programming and NVIDIA AI for All.'
        },
        th: {
          badge: 'สถาบันคุณวุฒิวิชาชีพ (สคช.)', period: '2023',
          title: 'คุณวุฒิวิชาชีพ ระดับ 4 และระดับ 5 (TPQI)',
          desc: 'ได้รับรองคุณวุฒิวิชาชีพ ระดับ 4 และ ระดับ 5 จากสถาบันคุณวุฒิวิชาชีพ (องค์การมหาชน) ควบคู่กับวุฒิบัตรด้าน AI จาก BOI และ NVIDIA'
        }
      }
    ];
    const KNOWLEDGE_BASE = [
      {
        keys: ['summary', 'background', 'who', 'overview', 'สรุป', 'ประวัติ', 'คือใคร', 'แนะนำตัว'],
        en: '<strong>Kittiya Asaisart (Kathy)</strong> has hands-on experience across <strong>Product & Project Management, Technology & Business Operations, Training, and Game Development</strong>:<br><br>• <strong>Current:</strong> Technology & Business Operations at Wansida Clinic (initiated a digital booking queue system using Product Owner practices), National Skill Standard Testing Examiner (3 fields), DSD External Trainer, and developing 3 independent game projects.<br>• <strong>Previous Roles:</strong> Video Game Administrator & Community Manager (Cfx.re), Product Owner at Rabbit Finance (now Rabbit Care), PO/BA & Project Coordinator at Finema (Verifined e-KYC, E-Cert, ETDA), Full Stack -> PO at Efficient dot GURU, Full Stack at Penguin Digital, BA at HODCOT (AIS project), and Security Engineer Intern at DCS (Datapro).',
        th: '<strong>เคธ (กฤตติยา อาศัยศาสน์)</strong> มีประสบการณ์ทำงานจริงทั้งฝั่ง <strong>Product & Project Management, Technology & Business Operations, งานสอน และ Game Development</strong> ค่ะ<br><br>• <strong>ปัจจุบัน:</strong> ดูแล Technology & Business Operations ที่ Wansida Clinic (เริ่มจากใช้กระบวนการแบบ Product Owner ทำระบบจองคิวดิจิทัล), ผู้ทดสอบมาตรฐานฝีมือแรงงาน 3 สาขา, วิทยากรภายนอกกรมพัฒนาฝีมือแรงงาน และกำลังพัฒนาเกมอิสระ 3 โปรเจกต์<br>• <strong>ก่อนหน้านี้:</strong> เคยเป็น Video Game Admin (Cfx.re), PO ที่ Rabbit Finance (ปัจจุบันคือ Rabbit Care), PO/BA & Project Coordinator ที่ Finema (Verifined, E-Cert, ETDA), Full Stack -> PO ที่ Efficient dot GURU, Full Stack ที่ Penguin Digital, BA ที่ HODCOT (โปรเจกต์ AIS) และฝึกงาน Security Engineer ที่ DCS ค่ะ'
      },
      {
        keys: ['finema', 'etda', 'e-cert', 'ecert', 'verifined', 'rabbit', 'wansida', 'ais', 'rsp', 'hodcot', 'po', 'product', 'ผลงาน'],
        en: 'Key project highlights:<br><br>1. <strong>HODCOT | AIS Real-time Sales Performance (RSP, Nov 2021 - Jan 2022):</strong> Business Analyst conducting Impact Analysis, Requirement Documentation, and transaction reconciliation logic across EasyApp, ROM, and mPAY for Topup, Prepaid, Postpaid, VAS, and FBB channels (covering commission estimates and ARS View / MyGoal dashboards).<br>2. <strong>Finema:</strong> PO & BA on Blockchain Digital Identity products including <strong>Verifined (e-KYC)</strong> and <strong>E-Cert</strong>, plus Project Coordinator for an <strong>ETDA</strong> Social Media Mobile Application and participant in ETDA Testbed (medical reimbursement e-documents).<br>3. <strong>Rabbit Finance (now Rabbit Care):</strong> PO for auto-insurance products, executive sales dashboard, and call-center tools.<br>4. <strong>Wansida Clinic:</strong> Applied PO practices to build a digital booking queue system, then expanded into business operations.',
        th: 'ผลงานและโปรเจกต์สำคัญของเคธค่ะ:<br><br>1. <strong>HODCOT | โครงการ AIS Real-time Sales Performance (RSP, พ.ย. 2021 - ม.ค. 2022):</strong> เป็น Business Analyst ทำ Impact Analysis, เอกสาร Requirement และวิเคราะห์เงื่อนไขการเทียบข้อมูลธุรกรรมระหว่าง EasyApp, ROM และ mPAY ครอบคลุม Topup, Prepaid, Postpaid, VAS และ FBB รวมถึงสเปก Dashboard, ARS View (MyGoal) และการคำนวณค่าคอมมิชชัน<br>2. <strong>Finema:</strong> เป็น PO & BA ในงาน Blockchain ทำระบบยืนยันตัวตน <strong>Verifined (e-KYC)</strong> และ <strong>E-Cert</strong> รวมถึงเป็น Project Coordinator ให้โครงการ Mobile Application ของ <strong>ETDA</strong> และร่วมสัมมนา ETDA Testbed ด้านเอกสารอิเล็กทรอนิกส์ทางการแพทย์<br>3. <strong>Rabbit Finance (ปัจจุบันคือ Rabbit Care):</strong> เป็น PO ดูแลระบบประกันรถยนต์, Dashboard ยอดขาย และเครื่องมือ Call Center<br>4. <strong>Wansida Clinic:</strong> ใช้กระบวนการแบบ PO ริเริ่มทำระบบจองคิวดิจิทัล ก่อนขยายมาดูแลฝั่ง Business Operations ค่ะ'
      },
      {
        keys: ['game', 'unity', 'fill', 'tiny', 'forgotten', 'mcp', 'cfx', 'admin', 'stream', 'twitch', 'เกม', 'แอดมิน'],
        en: 'Kathy\'s Game Development & Gaming Industry background:<br><br>• <strong>3 Games Currently in Development:</strong> 1. <strong>Fill a Word (Thai Edition)</strong>, 2. <strong>Tiny Paw Island</strong>, and 3. <strong>Forgotten Island</strong>, built using modern technologies alongside AI tools.<br>• <strong>Video Game Administrator & Community Manager (Cfx.re, Aug 2022 - Jul 2023):</strong> Full-time night-shift role managing Discord communities, tickets, in-game transactions, events, player issues, and server coordination with developers.<br>• <strong>Streaming & Esport:</strong> Tech & Gaming Streamer (Twitch/YouTube/Facebook) and U-League Esport Staff.',
        th: 'ด้านการพัฒนาเกมและประสบการณ์ในอุตสาหกรรมเกม:<br><br>• <strong>เกมที่อยู่ภายใต้การพัฒนา 3 เกม:</strong> 1. <strong>Fill a Word (Thai Edition)</strong>, 2. <strong>Tiny Paw Island</strong> และ 3. <strong>Forgotten Island</strong> โดยประยุกต์ใช้เทคโนโลยีต่างๆ ควบคู่กับเครื่องมือ AI Tools ในการพัฒนา<br>• <strong>Video Game Administrator & Community Manager (Cfx.re, ส.ค. 2022 - ก.ค. 2023):</strong> ปฏิบัติงานประจำกะกลางคืนเพื่อสร้างประสบการณ์ตรงในอุตสาหกรรมเกม ดูแลคอมมูนิตี้ Discord, Ticket, กิจกรรม และประสานงานเซิร์ฟเวอร์กับทีม Developer<br>• <strong>สตรีมเกม & อีสปอร์ต:</strong> จัดทำช่อง Live Streaming ด้านเทคโนโลยีและเกม และเป็นสตาฟท์ U-League Esport'
      },
      {
        keys: ['dsd', 'examiner', 'trainer', 'testing', 'e-test', 'cert', 'kmitl', 'quota', 'dcs', 'security', 'award', 'hackathon', 'accelerator', 'ผู้ทดสอบ', 'วิทยากร', 'กรมพัฒน์', 'ศูนย์ทดสอบ', 'รางวัล', 'แข่งขัน'],
        en: 'Official appointments, competitions & honors:<br><br>• <strong>AI Game Accelerator (AI & Robotics Hackathon 2026):</strong> Selected among the Top 30 Finalists and invited to showcase game projects at the event.<br>• <strong>Wansida Skill Standard Testing Center:</strong> Information Technology Officer & E-Testing System Administrator at a private testing center officially licensed by the Department of Skill Development, Ministry of Labour.<br>• <strong>National Skill Standard Testing Examiner (3 Fields):</strong> Generative AI (Level 2), Thai Massage (Level 1-2), and Western Spa Massage (Level 1).<br>• <strong>External Trainer (DSD, since 2022):</strong> Computer & Digital Technology.<br>• <strong>Education & Honors:</strong> B.Sc. IT (KMITL, Science Talent Type 2 Quota 2015), 1st Runner-Up Award in Smart City Management Capstone Project, and Security Engineer Intern at Datapro Computer Systems (DCS).',
        th: 'การแต่งตั้ง การแข่งขัน และเกียรติประวัติ:<br><br>• <strong>AI Game Accelerator (AI & Robotics Hackathon 2026):</strong> ผ่านเข้ารอบ 30 ทีมสุดท้าย และได้รับเชิญให้ร่วมจัดแสดงผลงานเกมภายในงาน<br>• <strong>ศูนย์ทดสอบมาตรฐานฝีมือแรงงานวรรษิดา:</strong> เจ้าหน้าที่ฝ่ายสารสนเทศและผู้ดูแลระบบ (Admin) ดูแลงานเทคโนโลยีสารสนเทศและระบบการทดสอบ E-Testing System ภายในศูนย์ทดสอบเอกชนที่ได้รับอนุญาตจากกรมพัฒนาฝีมือแรงงาน<br>• <strong>ผู้ทดสอบมาตรฐานฝีมือแรงงาน (3 สาขา):</strong> Generative AI ระดับ 2, พนักงานนวดไทย ระดับ 1-2 และสปาตะวันตก ระดับ 1<br>• <strong>วิทยากรบุคคลภายนอกกรมพัฒนาฝีมือแรงงาน (ตั้งแต่ปี 2022):</strong> หมวดคอมพิวเตอร์และเทคโนโลยีดิจิทัล<br>• <strong>การศึกษาและรางวัล:</strong> ป.ตรี IT สจล. รอบโควต้า (ความสามารถพิเศษวิทยาศาสตร์ ประเภท 2 ปี 2558), รางวัลรองชนะเลิศอันดับ 1 โครงงาน Capstone Smart City Management Scenario และฝึกงาน Security Engineer ที่ DCS'
      },
      {
        keys: ['recommend', 'colleague', 'review', 'linkedin', '6', 'รีวิว', 'เพื่อนร่วมงาน', 'คำแนะนำ'],
        en: 'All 6 LinkedIn recommendations highlight her versatility across tech and product (Piyapa, Blockfint), Agile discipline (Nichamon, ttb bank), positive problem-solving energy (Peerapark, Ex-Accenture), attention to detail at DCS (Sutita, Univ. of Manchester), warm team support (Jirawan, Bitkub / Ex-KBTG), and BA/PM understanding (Chatchai). You can read the originals on LinkedIn!',
        th: 'คำแนะนำจากเพื่อนร่วมงานทั้ง 6 ท่านบน LinkedIn พูดถึงความหลากหลายทางเทคนิคและ Product (คุณ Piyapa, Blockfint), การทำงานแบบ Agile ที่รับผิดชอบสูง (คุณ Nichamon, ttb bank), พลังบวกและโฟกัสการแก้ปัญหา (คุณ Peerapark, Ex-Accenture), ความละเอียดตอนฝึกงานที่ DCS (คุณ Sutita, Univ. of Manchester), ความอบอุ่นในการช่วยทีม (คุณ Jirawan, Bitkub / อดีต KBTG) และความเข้าใจงาน BA/PM (คุณ Chatchai) ค่ะ'
      }
    ];