/*
 * คุณสามารถเพิ่มบทสนทนาที่ไปเจอมาจากแชทจริงต่อท้ายอาเรย์ LESSONS ได้เลย
 * หัวข้อหลัก: "Minecraft", "Discord", "Web & Tech", "Everyday"
 */

window.CEFR_LEVELS = [
  { code: "A1", name: "Beginner", desc: "แนะนำตัว คำศัพท์พื้นฐาน ประโยคสั้น ๆ" },
  { code: "A2", name: "Elementary", desc: "อ่านแชทจับใจความได้ คุยเรื่องใกล้ตัว" },
  { code: "B1", name: "Intermediate", desc: "คุยโต้ตอบเรื่องที่สนใจได้คล่อง อธิบายเหตุผลได้" },
  { code: "B2", name: "Upper-Int.", desc: "ถกเถียง แสดงความเห็น เข้าใจบทสนทนาซับซ้อน" },
  { code: "C1", name: "Advanced", desc: "ใช้ภาษาแม่นยำ ยืดหยุ่น เข้าใจนัยแฝง" },
  { code: "C2", name: "Proficiency", desc: "สื่อสารได้ใกล้เคียงเจ้าของภาษาในทุกบริบท" }
];

window.LESSONS = [
  {
    id: "mc-1",
    topic: "Minecraft",
    level: "A2",
    title: "Joining a Server & Rules",
    summary: "ทักทายผู้เล่นใหม่และอธิบายกฎเซิร์ฟแบบสั้น ๆ",
    vocab: [
      { en: "lagging", th: "กระตุก / ดีเลย์", note: "My game is lagging right now." },
      { en: "griefing", th: "ทำลายบ้านหรือของคนอื่น", note: "No griefing allowed here." },
      { en: "drop by", th: "แวะมา", note: "Feel free to drop by my base." }
    ],
    steps: [
      {
        speaker: "Alex (Player)",
        en: "Hey! I just joined the server. Any rules I should know?",
        th: "เฮ้ เพิ่งเข้าเซิร์ฟมา มีกฎอะไรที่ฉันควรรู้ไหม?",
        choices: [
          { en: "Welcome! Just no griefing and keep it chill.", th: "ยินดีต้อนรับ! แค่ห้ามทำลายของคนอื่นและเล่นกันชิล ๆ", keywords: ["welcome", "no griefing", "chill"] },
          { en: "You can grab starter wood near spawn.", th: "ไปเก็บไม้เริ่มต้นแถว ๆ จุดเกิดได้เลยนะ", keywords: ["wood", "spawn", "starter"] }
        ],
        tip: "เวลาตอบเรื่องกฎในเกม ฝรั่งนิยมพูดสั้น ๆ ว่า 'keep it chill' แปลว่าเล่นกันสบาย ๆ ไม่ป่วน"
      },
      {
        speaker: "Alex (Player)",
        en: "Got it! Is it okay if I build my base near the lake?",
        th: "เข้าใจแล้ว! ถ้าฉันจะสร้างบ้านแถวทะเลสาบจะได้ไหม?",
        choices: [
          { en: "Yeah, go ahead. Nobody lives there yet.", th: "ได้เลย สร้างเลย ยังไม่มีใครอยู่ตรงนั้น", keywords: ["go ahead", "nobody", "yeah"] },
          { en: "Sure, just don't build too close to spawn.", th: "ได้สิ แต่อย่าสร้างใกล้จุดเกิดเกินไปนะ", keywords: ["sure", "too close", "spawn"] }
        ],
        tip: "'Go ahead' ใช้บ่อยมากเวลาอนุญาตให้เพื่อนทำอะไรบางอย่างได้เลย"
      }
    ]
  },
  {
    id: "mc-2",
    topic: "Minecraft",
    level: "B1",
    title: "Trading & Co-op Building",
    summary: "ชวนแลกของและแบ่งหน้าที่สร้างฐานด้วยกัน",
    vocab: [
      { en: "spare", th: "เหลือใช้ / พอแบ่งได้", note: "Do you have any spare iron?" },
      { en: "gather", th: "รวบรวม / เก็บ", note: "I will gather some cobblestone." },
      { en: "worth it", th: "คุ้มค่า", note: "That trip was totally worth it." }
    ],
    steps: [
      {
        speaker: "Sam (Builder)",
        en: "Do you have any spare iron? I broke my pickaxe again.",
        th: "นายพอมีเหล็กเหลือบ้างไหม? พลั่วฉันพังอีกแล้ว",
        choices: [
          { en: "Yeah, I'll drop some off at your chest.", th: "มี ๆ เดี๋ยวเอาไปฝากไว้ที่กล่องนายนะ", keywords: ["drop", "chest", "iron", "yeah"] },
          { en: "I'm running low too, let's go mining.", th: "ฉันก็ใกล้หมดเหมือนกัน ไปขุดเหมืองด้วยกันไหม", keywords: ["running low", "mining", "let's"] }
        ],
        tip: "'I'm running low (on something)' แปลว่าของเริ่มใกล้หมดแล้ว ใช้ได้กับทุกอย่างเลย"
      },
      {
        speaker: "Sam (Builder)",
        en: "Thanks a ton! If you gather wood, I'll finish the roof.",
        th: "ขอบคุณมาก! ถ้านายช่วยเก็บไม้ เดี๋ยวฉันทำหลังคาให้เสร็จ",
        choices: [
          { en: "Sounds like a plan. Give me ten minutes.", th: "ตกลงตามนั้น ขอเวลาฉันสิบนาที", keywords: ["plan", "ten", "minutes", "sounds"] },
          { en: "Deal! I'll grab oak logs right now.", th: "ดีล! เดี๋ยวไปตัดไม้โอ๊กมาให้เดี๋ยวนี้เลย", keywords: ["deal", "oak", "grab"] }
        ],
        tip: "'Sounds like a plan' ใช้เวลาเห็นด้วยกับแผนที่เพื่อนเสนอ"
      }
    ]
  },
  {
    id: "dc-1",
    topic: "Discord",
    level: "A2",
    title: "Casual Chat & Slang",
    summary: "ตอบแชทต่างชาติแบบเป็นธรรมชาติ ไม่ดูแข็งเหมือนตำรา",
    vocab: [
      { en: "up to", th: "กำลังทำอะไรอยู่", note: "What have you been up to?" },
      { en: "brb", th: "เดี๋ยวกลับมา (be right back)", note: "Grabbing water, brb!" },
      { en: "fair enough", th: "ก็จริง / เข้าใจได้", note: "Fair enough, let's do it tomorrow." }
    ],
    steps: [
      {
        speaker: "Mina (Discord)",
        en: "Yo, what are you up to tonight?",
        th: "โย่ว คืนนี้กำลังทำอะไรอยู่เหรอ?",
        choices: [
          { en: "Not much, just chilling and fixing my site.", th: "ไม่ค่อยมีอะไร นั่งชิลกับแต่งเว็บอยู่นิดหน่อย", keywords: ["not much", "chilling", "site"] },
          { en: "Just got online. Wanna play something?", th: "เพิ่งออนเลย อยากเล่นอะไรด้วยกันไหม?", keywords: ["online", "play", "wanna"] }
        ],
        tip: "คำว่า 'Not much' คือคำตอบมาตรฐานที่ธรรมชาติที่สุดเวลาเพื่อนถาม 'What are you up to?'"
      },
      {
        speaker: "Mina (Discord)",
        en: "Nice! Sorry I didn't reply earlier, my PC froze.",
        th: "เจ๋ง! โทษทีที่เมื่อกี้ไม่ได้ตอบ คอมฉันค้าง",
        choices: [
          { en: "No worries, it happens all the time.", th: "ไม่เป็นไรเลย เรื่องแบบนี้เกิดขึ้นประจำ", keywords: ["no worries", "happens"] },
          { en: "All good! Did you get it fixed?", th: "สบายมาก! แก้เสร็จหรือยัง?", keywords: ["all good", "fixed"] }
        ],
        tip: "'No worries' กับ 'All good' ใช้แทน 'Never mind' ได้เป็นกันเองกว่าเยอะครับ"
      }
    ]
  },
  {
    id: "dc-2",
    topic: "Discord",
    level: "B1",
    title: "Explaining a Misunderstanding",
    summary: "อธิบายเหตุผลหรือความเข้าใจผิดในห้องแชทอย่างสุภาพ",
    vocab: [
      { en: "my bad", th: "ฉันผิดเอง / โทษที", note: "Oh my bad, I misread that." },
      { en: "point out", th: "ชี้ให้เห็น / ทักท้วง", note: "Thanks for pointing that out." },
      { en: "make sense", th: "สมเหตุสมผล / เข้าใจได้", note: "Yeah, that makes total sense." }
    ],
    steps: [
      {
        speaker: "Kai (Mod)",
        en: "Hey, I think you posted the link in the wrong channel.",
        th: "เฮ้ ฉันว่านายแปะลิงก์ผิดห้องนะ",
        choices: [
          { en: "Oh my bad, thanks for pointing that out!", th: "อ้าว โทษที ขอบใจที่ช่วยบอกนะ!", keywords: ["my bad", "pointing", "thanks"] },
          { en: "Sorry about that! I'll move it right away.", th: "ขอโทษด้วย เดี๋ยวฉันย้ายให้เดี๋ยวนี้เลย", keywords: ["sorry", "move", "right away"] }
        ],
        tip: "'Right away' แปลว่าเดี๋ยวนี้เลย / ทันที"
      },
      {
        speaker: "Kai (Mod)",
        en: "No problem, just keep bots and links in the bot chat.",
        th: "ไม่มีปัญหา แค่เอาบอทกับลิงก์ไปคุยในห้องบอทก็พอ",
        choices: [
          { en: "Got it, makes total sense.", th: "รับทราบ เข้าใจได้เลยครับ", keywords: ["got it", "makes sense", "total"] },
          { en: "Will do, thanks for the heads up.", th: "ได้เลย ขอบใจที่เตือนนะ", keywords: ["will do", "heads up", "thanks"] }
        ],
        tip: "'Heads up' แปลว่าการบอกล่วงหน้าหรือเตือนให้รู้ตัวไว้ก่อน"
      }
    ]
  },
  {
    id: "web-1",
    topic: "Web & Tech",
    level: "A2",
    title: "Asking Feedback on Your Website",
    summary: "โชว์เว็บที่ทำเองและถามความเห็นเรื่องดีไซน์",
    vocab: [
      { en: "clean", th: "ดูสะอาดตา / เรียบหรู", note: "The layout looks really clean." },
      { en: "tweak", th: "ปรับแก้นิดหน่อย", note: "I just need to tweak the colors." },
      { en: "broken", th: "พัง / แสดงผลผิด", note: "The button looks broken on mobile." }
    ],
    steps: [
      {
        speaker: "Leo (Dev)",
        en: "Whoa, you built this page from scratch? It looks clean.",
        th: "โห ทำหน้านี้เองตั้งแต่ต้นเลยเหรอ? ดูสะอาดตาดีนะ",
        choices: [
          { en: "Thanks! I'm still tweaking a few things.", th: "ขอบคุณ! ยังปรับแก้นู่นนี่อยู่นิดหน่อย", keywords: ["thanks", "tweaking", "still"] },
          { en: "Appreciate it! I love retro styles.", th: "ขอบคุณมาก! ฉันชอบสไตล์เรโทรน่ะ", keywords: ["appreciate", "retro", "love"] }
        ],
        tip: "'From scratch' แปลว่าเริ่มทำเองจากศูนย์เลย"
      },
      {
        speaker: "Leo (Dev)",
        en: "The dark mode works nicely too. Any bugs left?",
        th: "โหมดมืดก็ทำงานดีนะ ยังมีบั๊กเหลืออยู่ไหม?",
        choices: [
          { en: "Just one small layout issue on phones.", th: "เหลือแค่ปัญหาเลย์เอาต์เล็ก ๆ บนมือถือ", keywords: ["layout", "phone", "issue", "small"] },
          { en: "None so far, fingers crossed!", th: "ตอนนี้ยังไม่เจอ หวังว่าจะไม่มีนะ!", keywords: ["none", "so far", "crossed"] }
        ],
        tip: "'So far' แปลว่าจนถึงตอนนี้ ส่วน 'fingers crossed' คือขอให้โชคดี/หวังว่าจะเป็นอย่างนั้น"
      }
    ]
  },
  {
    id: "web-2",
    topic: "Web & Tech",
    level: "B1",
    title: "Debugging a Feature Together",
    summary: "เล่าอาการบั๊กและลองหาวิธีแก้ร่วมกับเพื่อน",
    vocab: [
      { en: "figure out", th: "หาคำตอบ / คิดออก", note: "I can't figure out why it crashes." },
      { en: "work around", th: "ทางแก้ชั่วคราว", note: "Let's use a simple workaround." },
      { en: "refresh", th: "รีเฟรชหน้าเว็บ", note: "Try refreshing the page once." }
    ],
    steps: [
      {
        speaker: "Noah (Dev)",
        en: "So what happens when you click the save button?",
        th: "แล้วเกิดอะไรขึ้นตอนนายกดปุ่มเซฟเหรอ?",
        choices: [
          { en: "It works, but disappears after I refresh.", th: "มันทำงานนะ แต่พอรีเฟรชแล้วหายไปหมด", keywords: ["refresh", "disappears", "works"] },
          { en: "Nothing happens, I can't figure out why.", th: "ไม่มีอะไรเกิดขึ้นเลย ยังหาสาเหตุไม่ออก", keywords: ["nothing", "figure out", "why"] }
        ],
        tip: "'I can't figure out why' เป็นประโยคทองสำหรับสายเทคและการคุยทั่วไปเลย"
      },
      {
        speaker: "Noah (Dev)",
        en: "Sounds like it's not saving to local storage properly.",
        th: "ฟังดูเหมือนมันไม่ได้เซฟลง local storage ให้ถูกต้องนะ",
        choices: [
          { en: "Good catch! Let me check the key name.", th: "ตาไวมาก! เดี๋ยวฉันเช็กชื่อ key ดูนะ", keywords: ["good catch", "check", "key"] },
          { en: "That makes sense, I'll test it now.", th: "มีเหตุผล เดี๋ยวลองเทสต์ดูเลย", keywords: ["makes sense", "test", "now"] }
        ],
        tip: "'Good catch!' ใช้ชมเวลาเพื่อนสังเกตเห็นจุดผิดพลาดได้ไว"
      }
    ]
  },
  {
    id: "day-1",
    topic: "Everyday",
    level: "A2",
    title: "Talking About Music",
    summary: "แลกเปลี่ยนเพลงที่ช่วงนี้ฟังบ่อย ๆ",
    vocab: [
      { en: "on repeat", th: "เปิดวนซ้ำ ๆ", note: "I've had this song on repeat." },
      { en: "vibe", th: "บรรยากาศ / ฟีล", note: "This track has a calm vibe." },
      { en: "into", th: "กำลังอิน / ชอบ", note: "I'm really into lo-fi beats." }
    ],
    steps: [
      {
        speaker: "Ren (Friend)",
        en: "What kind of music are you into lately?",
        th: "ช่วงนี้นายกำลังอินเพลงแนวไหนอยู่เหรอ?",
        choices: [
          { en: "I'm really into chill songs for late nights.", th: "ช่วงนี้อินเพลงชิล ๆ ไว้ฟังตอนดึก", keywords: ["into", "chill", "late"] },
          { en: "Mostly retro vibes and soft rock.", th: "ส่วนใหญ่เป็นแนวเรโทรกับซอฟต์ร็อก", keywords: ["retro", "rock", "vibe"] }
        ],
        tip: "'Lately' แปลว่าช่วงนี้ (วางท้ายประโยคได้เลย)"
      },
      {
        speaker: "Ren (Friend)",
        en: "Send me a track! I need something new to listen to.",
        th: "ส่งเพลงมาให้ฟังหน่อยสิ อยากหาอะไรใหม่ ๆ ฟัง",
        choices: [
          { en: "Sure! I've had this one on repeat all week.", th: "ได้เลย! เพลงนี้ฉันเปิดวนทั้งอาทิตย์เลย", keywords: ["on repeat", "sure", "week"] },
          { en: "Check this out, the vibe is great.", th: "ลองฟังเพลงนี้ดู ฟีลดีมากเลย", keywords: ["check", "vibe", "great"] }
        ],
        tip: "'On repeat' แปลว่าเปิดฟังวนซ้ำไม่หยุด"
      }
    ]
  },
  {
    id: "day-2",
    topic: "Everyday",
    level: "B1",
    title: "Setting Personal Goals",
    summary: "คุยเรื่องเป้าหมายและการฝึกฝนทีละนิดทุกวัน",
    vocab: [
      { en: "stick to", th: "ทำตามอย่างต่อเนื่อง", note: "It's hard to stick to a habit." },
      { en: "progress", th: "ความก้าวหน้า", note: "Small progress is still progress." },
      { en: "get used to", th: "เริ่มชินกับ", note: "You'll get used to it soon." }
    ],
    steps: [
      {
        speaker: "Joy (Friend)",
        en: "How's your English practice going this week?",
        th: "อาทิตย์นี้การฝึกภาษาอังกฤษเป็นยังไงบ้าง?",
        choices: [
          { en: "Pretty good! I'm trying to stick to ten minutes a day.", th: "ค่อนข้างดีเลย พยายามฝึกวันละสิบนาทีให้ต่อเนื่อง", keywords: ["stick to", "ten", "good"] },
          { en: "Slow, but I feel like I'm making progress.", th: "ค่อย ๆ ไป แต่รู้สึกว่ามีความก้าวหน้าขึ้นนะ", keywords: ["progress", "slow", "feel"] }
        ],
        tip: "'Making progress' แปลว่ากำลังก้าวหน้าขึ้นเรื่อย ๆ"
      },
      {
        speaker: "Joy (Friend)",
        en: "That's the best way to do it. You'll get used to it fast.",
        th: "นั่นแหละวิธีที่ดีที่สุดเลย เดี๋ยวนายก็จะชินเร็วมาก",
        choices: [
          { en: "Hopefully! I want to reach B1 soon.", th: "หวังว่าจะเป็นงั้นนะ! อยากไปให้ถึง B1 เร็ว ๆ", keywords: ["hopefully", "b1", "reach"] },
          { en: "Thanks! Reading out loud helps a lot.", th: "ขอบคุณนะ! การอ่านออกเสียงช่วยได้เยอะเลย", keywords: ["thanks", "out loud", "helps"] }
        ],
        tip: "'Hopefully' แปลว่าหวังว่าจะ... (ใช้แทน 'I hope so' ได้สั้นและคล่อง)"
      }
    ]
  }
];

window.SHADOWING_SENTENCES = [
  { id: "s1", topic: "Discord", level: "A2", en: "No worries, it happens all the time.", th: "ไม่เป็นไรเลย เรื่องแบบนี้เกิดขึ้นประจำ" },
  { id: "s2", topic: "Discord", level: "A2", en: "Not much, I'm just chilling tonight.", th: "ไม่ค่อยมีอะไร คืนนี้นั่งชิลอยู่เฉย ๆ" },
  { id: "s3", topic: "Minecraft", level: "A2", en: "Feel free to drop by my base anytime.", th: "แวะมาที่ฐานฉันได้ตลอดเลยนะ" },
  { id: "s4", topic: "Minecraft", level: "B1", en: "I'm running low on iron, let's go mining.", th: "เหล็กฉันใกล้หมดแล้ว ไปขุดเหมืองด้วยกันไหม" },
  { id: "s5", topic: "Web & Tech", level: "A2", en: "I built this page from scratch and I'm still tweaking it.", th: "ฉันสร้างหน้านี้จากศูนย์และยังปรับแก้อยู่" },
  { id: "s6", topic: "Web & Tech", level: "B1", en: "It works fine, but the data disappears after I refresh.", th: "มันทำงานปกติ แต่ข้อมูลหายตอนฉันรีเฟรช" },
  { id: "s7", topic: "Everyday", level: "A2", en: "I've had this song on repeat all week.", th: "ฉันเปิดเพลงนี้วนซ้ำทั้งอาทิตย์เลย" },
  { id: "s8", topic: "Everyday", level: "B1", en: "Small progress every day is how you get used to it.", th: "ความก้าวหน้าเล็ก ๆ ทุกวันคือวิธีที่ทำให้คุณเริ่มชินกับมัน" }
];
