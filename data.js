// 這個檔案放「資料」：內容就是 AI 整理出來的 JSON，前面只多了 const CAPSULE_DATA =
// 網頁連上 Google 試算表時，項目（書、電影、音樂…）以試算表為準；
// 這裡的「年度標題、總結、封面圖提示詞」才是 AI 於年末產生、網頁實際使用的內容。
const CAPSULE_DATA = {
  "years": [
    {
      "year": 2025,
      "title": "里昂交換與舞台感動之年",
      "summary": "這一年去里昂交換、常在朋友的公寓過夜留下回憶，也被盧廣仲的方大同cover舞台和《混沌少年時》深深打動。",
      "image_prompt": "A glowing silver Pensieve basin in a dim, misty stone chamber, its swirling liquid surface revealing drifting memories of a year abroad: cobblestone streets and river bridges of Lyon at dusk, a cozy small apartment window lit warmly at night near a business school campus, scattered train tickets and travel photos, a warm spotlit stage with a lone guitar and microphone, and a tense, moody TV-drama frame with shadowy figures. Soft silvery-blue mist rising from the basin, muted European tones of cream, slate blue and warm amber, nostalgic and reflective atmosphere, painterly cinematic lighting, no recognizable faces, no text.",
      "sections": {
        "books": [],
        "movies": [
          { "name": "混沌少年時", "reason": "集數少，猜測犯人到底是不是那個底迪時很屏氣寧人，好看！", "rating": 4 }
        ],
        "music": [
          { "name": "盧廣仲的方大同cover舞台", "reason": "無原因，超級讚", "rating": 5 }
        ],
        "events": [
          { "name": "去里昂交換", "reason": "去了很多地方、認識很多人，雖然上課不太認真，但應該在其他方面還是有些收穫，然後英文要再加強...", "rating": 5 }
        ],
        "highlights": [
          { "name": "C的里昂台北公寓", "reason": "離emlyon很近 所以常常去找他並且過夜 可能因為在國外脫離家人的管理 想住哪就住哪 這也算是我的里昂回憶之一", "rating": 5 }
        ]
      }
    },
    {
      "year": 2026,
      "title": "音樂祭與高雄的熱血一年",
      "summary": "這一年在演唱會、獨立樂團專場、音樂祭和啤酒節裡沉浸現場音樂，也帶朋友玩高雄、和爸爸去澎湖、帶貓咪外出練習，雖然下半年遇到爛人室友，整體仍是充實又熱鬧的一年。",
      "image_prompt": "A luminous Pensieve basin overflowing with vibrant, swirling memories of a year of live music and small adventures: a packed arena glowing with a sea of lightsticks, an intimate indie band gig under warm neon stage lights, a first outdoor music festival on a sunny beach with tents and waving crowds, a summer beer festival by a harbor at night with a solo performer silhouetted under spotlights, sunny Kaohsiung scenes of warehouse art districts and cozy cafés, a road trip across a sea bridge to a windswept island with basalt cliffs, a small cat peeking from a travel carrier inside a car, a plate of cinnamon apple pancakes glowing like a comforting memory, and one small dark storm cloud drifting at the edge of the swirl. Energetic yet warm palette of violet, neon pink, sunset orange and ocean blue, sparkling silver mist rising from the basin, joyful and nostalgic mood, dreamy cinematic illustration, only anonymous silhouettes, no recognizable faces, no text.",
      "sections": {
        "books": [
          { "name": "進烤箱的好日子", "reason": "大家都推推，但我沒有看很懂", "rating": 3 }
        ],
        "movies": [
          { "name": "柔美的細胞小將3", "reason": "之前有看過第一季但被我棄劇了，第三季柔美結婚了！因為是好的結局，所以我有追完", "rating": 4 }
        ],
        "music": [
          { "name": "落日飛車", "reason": "落日飛車", "rating": 5 },
          { "name": "YT: 2026大港開唱現場｜Gummy B x 陳嫺靜：完整演出", "reason": "YT: 2026大港開唱現場｜Gummy B x 陳嫺靜：完整演出", "rating": 5 }
        ],
        "events": [
          { "name": "This is for巡演台北站", "reason": "追那麼久終於看到本人們，座位差一個走道就是VIP區 算是用6800體驗8800的位置", "rating": 5 },
          { "name": "朋友來高雄玩", "reason": "朋友來看防彈的演唱會，順便來找我玩（蹭住宿），帶他去我平常常去的咖啡廳、早午餐店、美術館區、駁二等等，原本他對高雄沒什麼興趣，甚至會想要skip掉直接去台南，透過這次讓他對高雄改觀，我要自稱為高雄觀光大使", "rating": 5 },
          { "name": "2026啤酒節看周子瑜第一次solo舞台", "reason": "聽他講超多中文，還有唱第一天、自己一個人唱What is love，超級幸福。也讓朋友覺得高雄很讚！！", "rating": 5 },
          { "name": "浪人祭", "reason": "第一次去音樂祭 也覺得把自己照顧的真好 給自己100分", "rating": 5 }
        ],
        "highlights": [
          { "name": "Kuri外出訓練", "reason": "突然想帶啊哭出門看看，買了外出籠、背袋，設備俱全，但小貓不愛，但可以接受開車出門但待在車上，所以算是有進步？！", "rating": 5 },
          { "name": "一點點輕食", "reason": "找到好吃的肉桂蘋果鬆餅，代替想念阿姆的蘋果派", "rating": 4 },
          { "name": "去澎湖", "reason": "第二個離島解鎖！和我爸一起開車去，我是上車睡覺、或是到達景點後繼續睡我的，也很開心", "rating": 4 },
          { "name": "下半年遇到爛人室友", "reason": "自私的人 晚睡或不睡不知道在書桌前大興什麼土木 沒衛生觀念 連一顆星都不想給他 但又想記著", "rating": 1 }
        ]
      }
    }
  ]
};
