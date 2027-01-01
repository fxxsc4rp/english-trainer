/*
 * Mock Exam Banks (Official CEFR Style: Listening + Reading + Use of English)
 * เกณฑ์สอบผ่าน: >= 70% เพื่อปลดล็อกเป้าหมายระดับถัดไป
 */

window.EXAMS = {
  A2: {
    code: "A2",
    title: "A2 Elementary — Mock Test",
    durationSec: 420,
    passPct: 70,
    desc: "วัดความเข้าใจแชทพื้นฐาน การฟังประโยคสั้น และแกรมมาร์จำเป็นก่อนขึ้น B1",
    questions: [
      {
        section: "Listening",
        audio: "Hey, I'll be online in about fifteen minutes. Just grabbing some food first.",
        prompt: "What is the speaker doing before coming online?",
        options: ["Fixing their computer", "Getting something to eat", "Going to sleep", "Calling a friend"],
        answer: 1,
        explain: "คำว่า 'grabbing some food' แปลว่าไปหาอะไรกินก่อนจะออนในอีก 15 นาที"
      },
      {
        section: "Listening",
        audio: "Sorry I missed your message earlier. My phone battery died on the bus.",
        prompt: "Why didn't the speaker reply earlier?",
        options: ["They were angry", "Their phone had no battery", "They lost their bus ticket", "They turned off Discord"],
        answer: 1,
        explain: "'My phone battery died' แปลว่าแบตมือถือหมด"
      },
      {
        section: "Reading",
        passage: "Server Notice: Maintenance starts at 11 PM tonight and will take around 30 minutes. Please log out safely before then so you don't lose your items.",
        prompt: "What should players do before 11 PM?",
        options: ["Change their password", "Buy more items", "Log out safely", "Invite new friends"],
        answer: 2,
        explain: "ข้อความเตือนให้ 'log out safely before then' เพื่อไม่ให้ไอเทมหาย"
      },
      {
        section: "Use of English",
        prompt: "I usually ______ English videos before I go to bed.",
        options: ["watch", "watching", "watched", "watches"],
        answer: 0,
        explain: "พูดถึงกิจวัตรประจำ ('usually') กับประธาน I ใช้กริยาช่อง 1 'watch'"
      },
      {
        section: "Use of English",
        prompt: "If you need help with the rules, feel free ______ me anytime.",
        options: ["ask", "asking", "to ask", "asked"],
        answer: 2,
        explain: "โครงสร้าง 'feel free to + V.1' แปลว่าทำได้เลยไม่ต้องเกรงใจ"
      },
      {
        section: "Use of English",
        prompt: "This layout looks really clean, ______ the text is a bit too small.",
        options: ["so", "but", "because", "or"],
        answer: 1,
        explain: "ใจความสองฝั่งขัดแย้งกัน (ดีไซน์สะอาด แต่ตัวหนังสือเล็กไปหน่อย) จึงใช้ 'but'"
      }
    ]
  },
  B1: {
    code: "B1",
    title: "B1 Intermediate — Formal Mock Exam",
    durationSec: 600,
    passPct: 70,
    desc: "ข้อสอบจำลองระดับ B1 (Listening + Reading + Use of English) สำหรับพิสูจน์ว่าสื่อสารและเข้าใจบริบทได้คล่อง",
    questions: [
      {
        section: "Listening",
        audio: "I tried tweaking the navigation bar last night, and it looks great on my laptop. However, the buttons still overlap whenever I open the page on a small phone screen.",
        prompt: "What problem still remains on the website?",
        options: ["The colors are too dark", "The buttons overlap on small phones", "The page won't load on laptops", "The navigation bar is missing"],
        answer: 1,
        explain: "ผู้พูดบอกว่าบนคอมดูดีแล้ว แต่บนจอมือถือเล็กปุ่มยังซ้อนทับกัน ('overlap')"
      },
      {
        section: "Listening",
        audio: "If we want to finish the castle before the weekend, we should split the tasks. You can gather oak logs while I work on the stone walls.",
        prompt: "Why does the speaker suggest splitting the tasks?",
        options: ["To finish the build before the weekend", "Because they ran out of stone", "To invite more players", "Because oak logs are rare"],
        answer: 0,
        explain: "เพื่อที่จะสร้างปราสาทให้เสร็จทันก่อนสุดสัปดาห์ ('before the weekend')"
      },
      {
        section: "Reading",
        passage: "Many learners think they need to memorize hundreds of grammar rules before speaking. In reality, listening to short natural conversations and repeating useful chunks helps your brain respond much faster during real chats.",
        prompt: "According to the passage, what helps learners respond faster in real chats?",
        options: ["Memorizing long grammar books", "Writing formal essays every day", "Listening to short conversations and repeating chunks", "Avoiding unfamiliar words"],
        answer: 2,
        explain: "บทความชี้ว่าการฟังบทสนทนาสั้น ๆ และพูดซ้ำเป็นชุดคำ (chunks) ช่วยให้สมองตอบสนองได้ไวกว่า"
      },
      {
        section: "Reading",
        passage: "Hi team, I've updated the bot commands so that new members get a welcome message automatically. Please test it once today and let me know if you spot any glitches.",
        prompt: "What does 'spot any glitches' mean in this message?",
        options: ["Add new colors", "Notice any small bugs or errors", "Delete old messages", "Block new members"],
        answer: 1,
        explain: "'spot any glitches' หมายถึงสังเกตเห็นบั๊กหรือข้อผิดพลาดเล็ก ๆ"
      },
      {
        section: "Use of English",
        prompt: "I've been learning English ______ about two years, mostly through online chats.",
        options: ["since", "for", "during", "from"],
        answer: 1,
        explain: "ระบุระยะเวลา ('about two years') กับ Present Perfect Continuous ใช้ 'for'"
      },
      {
        section: "Use of English",
        prompt: "Unless we fix that bug soon, users ______ be able to save their progress.",
        options: ["won't", "wouldn't", "didn't", "haven't"],
        answer: 0,
        explain: "First Conditional ('Unless + Present Simple, S + will/won't + V.1')"
      },
      {
        section: "Use of English",
        prompt: "Thanks for pointing ______ the typo on the home page.",
        options: ["up", "out", "in", "over"],
        answer: 1,
        explain: "Phrasal verb 'point out' แปลว่าชี้ให้เห็น / ทักให้รู้"
      },
      {
        section: "Use of English",
        prompt: "I'm not used to ______ English out loud yet, but shadowing helps a lot.",
        options: ["speak", "spoke", "speaking", "to speak"],
        answer: 2,
        explain: "โครงสร้าง 'be used to + V.ing' แปลว่าคุ้นชินกับ..."
      }
    ]
  },
  B2: {
    code: "B2",
    title: "B2 Upper-Intermediate — Formal Mock Exam",
    durationSec: 720,
    passPct: 70,
    desc: "ข้อสอบจำลองระดับ B2 เน้นการจับใจความเชิงลึก น้ำเสียงผู้พูด และโครงสร้างประโยคที่ซับซ้อนขึ้น",
    questions: [
      {
        section: "Listening",
        audio: "While the new interface definitely looks sleeker, several long-time users argued that moving the settings menu made routine tasks take twice as long as before.",
        prompt: "What was the main concern raised by long-time users?",
        options: ["The interface looks outdated", "Common tasks became slower to complete", "The app stopped working completely", "Too many colors were removed"],
        answer: 1,
        explain: "ผู้ใช้เดิมบ่นว่าการย้ายเมนูตั้งค่าทำให้ทำงานประจำช้าลงเป็นสองเท่า ('take twice as long')"
      },
      {
        section: "Listening",
        audio: "Had I known the server was going to wipe this morning, I wouldn't have spent three hours organizing my storage room last night.",
        prompt: "How does the speaker feel about last night's work?",
        options: ["Proud of their progress", "Frustrated that their effort was wasted", "Excited to start again", "Confused about the date"],
        answer: 1,
        explain: "โครงสร้าง Inverted Third Conditional ('Had I known...') แสดงความเสียดาย/หงุดหงิดที่ลงแรงไปฟรี ๆ"
      },
      {
        section: "Reading",
        passage: "Building fluency is rarely about knowing every obscure word in a dictionary. Strong B2 speakers rely on paraphrasing: when a specific term slips their mind, they explain the idea smoothly using simpler language without breaking the flow of the conversation.",
        prompt: "What strategy do strong B2 speakers use when they forget a word?",
        options: ["They stop talking and look it up immediately", "They switch back to their native language", "They explain the idea with simpler words", "They skip the entire topic"],
        answer: 2,
        explain: "'paraphrasing' คือการอธิบายความคิดด้วยคำที่ง่ายกว่าเพื่อให้บทสนทนาไหลลื่นต่อไป"
      },
      {
        section: "Use of English",
        prompt: "By the time we release the update next month, we ______ all the major bugs.",
        options: ["fix", "will fix", "will have fixed", "fixed"],
        answer: 2,
        explain: "'By the time + Present Simple' คู่กับ Future Perfect ('will have fixed') เพื่อบอกว่าสิ่งนั้นจะเสร็จเรียบร้อยก่อนเวลานั้น"
      },
      {
        section: "Use of English",
        prompt: "Not only ______ fast, but it also runs smoothly on older laptops.",
        options: ["the site is", "is the site", "the site was", "was the site"],
        answer: 1,
        explain: "เมื่อขึ้นต้นประโยคด้วย 'Not only' ต้องมีการกลับคำ (Inversion): 'Not only is the site fast...'"
      },
      {
        section: "Use of English",
        prompt: "She didn't mean to offend anyone; her comment was taken out of ______.",
        options: ["context", "control", "order", "reach"],
        answer: 0,
        explain: "สำนวน 'taken out of context' แปลว่าถูกยกมาตีความโดยตัดบริบทเดิมออก"
      },
      {
        section: "Use of English",
        prompt: "It's high time you ______ practicing speaking regularly instead of only reading.",
        options: ["start", "started", "have started", "will start"],
        answer: 1,
        explain: "โครงสร้าง 'It's high time + Subject + V.2' แปลว่าถึงเวลาแล้วที่ควรจะ..."
      }
    ]
  },
  C1: {
    code: "C1",
    title: "C1 Advanced — Formal Mock Exam",
    durationSec: 720,
    passPct: 70,
    desc: "ข้อสอบจำลองระดับ C1 เน้นความแม่นยำของคำศัพท์ระดับสูง การตีความนัยแฝง และสำนวนทางการ",
    questions: [
      {
        section: "Listening",
        audio: "On the surface, the proposal sounds pragmatic, yet it glosses over the long-term maintenance burden that a small volunteer team would realistically struggle to shoulder.",
        prompt: "What is the speaker's attitude toward the proposal?",
        options: ["Fully supportive", "Cautiously skeptical due to maintenance demands", "Indifferent", "Concerned only about aesthetics"],
        answer: 1,
        explain: "'glosses over' แปลว่ามองข้าม/พูดผ่าน ๆ ทำให้ผู้พูดมองว่าข้อเสนอนี้ยังไม่รอบคอบเรื่องภาระการดูแลระยะยาว"
      },
      {
        section: "Reading",
        passage: "True linguistic agility lies not merely in grammatical precision, but in register control — knowing instinctively when a brisk colloquial aside fits better than an ornate sentence.",
        prompt: "What does 'register control' refer to in the passage?",
        options: ["Speaking as quickly as possible", "Adjusting formality to suit the situation", "Memorizing technical vocabulary", "Avoiding idioms entirely"],
        answer: 1,
        explain: "'register control' คือการเลือกระดับภาษา (ทางการ/ไม่ทางการ) ให้เหมาะกับบริบท"
      },
      {
        section: "Use of English",
        prompt: "Scarcely ______ the new feature when users spotted an unexpected edge case.",
        options: ["we had launched", "had we launched", "we launched", "have we launched"],
        answer: 1,
        explain: "โครงสร้าง Inversion กับ 'Scarcely + had + S + V.3 ... when ...'"
      },
      {
        section: "Use of English",
        prompt: "The documentation is thorough, ______ a little dense for complete beginners.",
        options: ["albeit", "despite", "unless", "whereas"],
        answer: 0,
        explain: "'albeit' แปลว่าแม้ว่า / ถึงจะ (ใช้เชื่อมส่วนขยายสั้น ๆ โดยไม่ต้องมีประโยคเต็ม)"
      },
      {
        section: "Use of English",
        prompt: "Her concise explanation managed to cut ______ all the unnecessary jargon.",
        options: ["through", "down", "back", "off"],
        answer: 0,
        explain: "'cut through' แปลว่าฝ่า/ตัดผ่านสิ่งที่ซับซ้อนหรือเยิ่นเย้อไปถึงแก่น"
      }
    ]
  },
  C2: {
    code: "C2",
    title: "C2 Proficiency — Mastery Check",
    durationSec: 720,
    passPct: 70,
    desc: "แบบทดสอบท้าทายระดับ C2 เน้นความละเอียดอ่อนทางภาษา (nuance) และโครงสร้างระดับเจ้าของภาษา",
    questions: [
      {
        section: "Reading",
        passage: "To dismiss the design as merely nostalgic is to miss its quiet discipline: every border, pixel, and blank space earns its keep by stripping away friction rather than adding spectacle.",
        prompt: "What does 'earns its keep' mean in this context?",
        options: ["Costs a lot of money", "Justifies its presence by being useful", "Looks old-fashioned", "Confuses new visitors"],
        answer: 1,
        explain: "สำนวน 'earn one's keep' หมายถึงทำประโยชน์คุ้มค่ากับการที่มีอยู่ตรงนั้น"
      },
      {
        section: "Use of English",
        prompt: "The two drafts are virtually identical, ______ a subtle shift in tone in the closing paragraph.",
        options: ["save for", "due to", "in spite", "as for"],
        answer: 0,
        explain: "'save for' เป็นสำนวนทางการแปลว่า ยกเว้นเพียง / นอกเสียจาก"
      },
      {
        section: "Use of English",
        prompt: "Seldom do complex problems ______ themselves to a single, effortless solution.",
        options: ["lend", "offer", "yield", "grant"],
        answer: 0,
        explain: "Collocation 'lend oneself/itself to something' แปลว่าเหมาะกับ / เอื้อต่อ"
      },
      {
        section: "Use of English",
        prompt: "Whatever you do, don't let a minor setback ______ your momentum.",
        options: ["derail", "depart", "detract", "deduct"],
        answer: 0,
        explain: "'derail momentum' หมายถึงทำให้จังหวะหรือความต่อเนื่องสะดุด/ตกราง"
      }
    ]
  }
};
