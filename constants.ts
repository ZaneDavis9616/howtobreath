import { TrainingModule, ArticleSection, Language } from './types';

export const TRAINING_MODULES: Record<Language, TrainingModule[]> = {
  en: [
    {
      id: 'stage1-basic',
      title: 'Supine Diaphragmatic',
      description: 'Eliminate chest breathing compensation and establish brain-diaphragm connection.',
      stage: 1,
      durationMin: 10,
      pattern: { inhale: 4, hold1: 0, exhale: 6, hold2: 0 },
      technique: 'Lie on back, one hand on chest, one on belly. Only belly moves.',
      benefit: 'Foundation of all breathing mechanics.'
    },
    {
      id: 'stage1-croc',
      title: 'Crocodile Breathing',
      description: 'Use tactile feedback from the floor to force posterior expansion.',
      stage: 1,
      durationMin: 5,
      pattern: { inhale: 3, hold1: 1, exhale: 4, hold2: 1 },
      technique: 'Prone position (on stomach). Push belly into floor to expand lower back.',
      benefit: 'Posterior rib cage expansion.'
    },
    {
      id: 'stage2-360',
      title: '360° Expansion',
      description: 'Bucket Handle movement training for lateral rib expansion.',
      stage: 2,
      durationMin: 15,
      pattern: { inhale: 5, hold1: 2, exhale: 5, hold2: 0 },
      technique: 'Use a band around lower ribs. Expand against resistance in all directions.',
      benefit: 'Lung volume optimization.'
    },
    {
      id: 'stage3-478',
      title: '4-7-8 Relaxation',
      description: 'Powerful parasympathetic activation for sleep and anxiety.',
      stage: 3,
      durationMin: 5,
      pattern: { inhale: 4, hold1: 7, exhale: 8, hold2: 0 },
      technique: 'Tongue on roof of mouth. Silent inhale, whoosh exhale.',
      benefit: 'Deep Calm & HRV Boost.'
    },
    {
      id: 'stage3-box',
      title: 'Box Breathing',
      description: 'Tactical breathing for high-stress focus and emotional regulation.',
      stage: 3,
      durationMin: 10,
      pattern: { inhale: 4, hold1: 4, exhale: 4, hold2: 4 },
      technique: 'Equal duration for all four phases of breath.',
      benefit: 'Focus & Stress Resilience.'
    },
    {
      id: 'stage4-athletic',
      title: 'Athletic Integration',
      description: 'Maintain IAP (Intra-Abdominal Pressure) during movement.',
      stage: 4,
      durationMin: 20,
      pattern: { inhale: 4, hold1: 0, exhale: 4, hold2: 0 },
      technique: 'Sync breath with squats/movement. Inhale down, Exhale up.',
      benefit: 'Core Stability & Power.'
    }
  ],
  ja: [
    {
      id: 'stage1-basic',
      title: '仰臥位横隔膜呼吸',
      description: '胸式呼吸の代償運動を排除し、脳と横隔膜の接続を確立します。',
      stage: 1,
      durationMin: 10,
      pattern: { inhale: 4, hold1: 0, exhale: 6, hold2: 0 },
      technique: '仰向けになり、片手を胸に、もう片方を腹部に置く。腹部のみを動かす。',
      benefit: 'すべての呼吸力学の基礎。'
    },
    {
      id: 'stage1-croc',
      title: 'クロコダイル呼吸',
      description: '床からの触覚フィードバックを利用して、背部の拡張を促します。',
      stage: 1,
      durationMin: 5,
      pattern: { inhale: 3, hold1: 1, exhale: 4, hold2: 1 },
      technique: 'うつ伏せになる。腹部を床に押し付け、腰を膨らませる。',
      benefit: '後部胸郭の拡張。'
    },
    {
      id: 'stage2-360',
      title: '360° 拡張',
      description: '側方肋骨拡張のためのバケツハンドル運動トレーニング。',
      stage: 2,
      durationMin: 15,
      pattern: { inhale: 5, hold1: 2, exhale: 5, hold2: 0 },
      technique: '下部肋骨の周りにバンドを使用。抵抗に逆らって全方向に拡張する。',
      benefit: '肺活量の最適化。'
    },
    {
      id: 'stage3-478',
      title: '4-7-8 リラクゼーション',
      description: '睡眠と不安のための強力な副交感神経活性化。',
      stage: 3,
      durationMin: 5,
      pattern: { inhale: 4, hold1: 7, exhale: 8, hold2: 0 },
      technique: '舌を上顎につける。静かに吸い、「フーッ」と吐く。',
      benefit: '深い静寂とHRV向上。'
    },
    {
      id: 'stage3-box',
      title: 'ボックスブリージング',
      description: '高ストレス時の集中と感情調整のための戦術的呼吸。',
      stage: 3,
      durationMin: 10,
      pattern: { inhale: 4, hold1: 4, exhale: 4, hold2: 4 },
      technique: '呼吸の4つのフェーズすべてを同じ長さにする。',
      benefit: '集中力とストレス耐性。'
    },
    {
      id: 'stage4-athletic',
      title: 'アスレチック統合',
      description: '動作中にIAP（腹腔内圧）を維持する。',
      stage: 4,
      durationMin: 20,
      pattern: { inhale: 4, hold1: 0, exhale: 4, hold2: 0 },
      technique: 'スクワット/動作と呼吸を同期させる。吸って下がり、吐いて上がる。',
      benefit: '体幹の安定性とパワー。'
    }
  ],
  zh: [
    {
      id: 'stage1-basic',
      title: '仰卧膈肌呼吸',
      description: '消除胸式呼吸代偿，建立大脑-膈肌连接。',
      stage: 1,
      durationMin: 10,
      pattern: { inhale: 4, hold1: 0, exhale: 6, hold2: 0 },
      technique: '仰卧，一手置于胸部，一手置于腹部。仅腹部起伏。',
      benefit: '所有呼吸力学的基础。'
    },
    {
      id: 'stage1-croc',
      title: '鳄鱼式呼吸',
      description: '利用地面的触觉反馈，强制后背部扩张。',
      stage: 1,
      durationMin: 5,
      pattern: { inhale: 3, hold1: 1, exhale: 4, hold2: 1 },
      technique: '俯卧姿势。将腹部压向地面以扩张下背部。',
      benefit: '后肋廓扩张。'
    },
    {
      id: 'stage2-360',
      title: '360° 全方位扩张',
      description: '侧肋扩张的“提桶柄”运动训练。',
      stage: 2,
      durationMin: 15,
      pattern: { inhale: 5, hold1: 2, exhale: 5, hold2: 0 },
      technique: '在下肋周围使用弹力带。对抗阻力向各个方向扩张。',
      benefit: '肺容量优化。'
    },
    {
      id: 'stage3-478',
      title: '4-7-8 放松法',
      description: '针对睡眠和焦虑的强力副交感神经激活。',
      stage: 3,
      durationMin: 5,
      pattern: { inhale: 4, hold1: 7, exhale: 8, hold2: 0 },
      technique: '舌尖抵住上颚。静音吸气，呼啸呼气。',
      benefit: '深度平静与HRV提升。'
    },
    {
      id: 'stage3-box',
      title: '箱式呼吸',
      description: '用于高压专注和情绪调节的战术呼吸。',
      stage: 3,
      durationMin: 10,
      pattern: { inhale: 4, hold1: 4, exhale: 4, hold2: 4 },
      technique: '呼吸的四个阶段时长相等。',
      benefit: '专注力与抗压韧性。'
    },
    {
      id: 'stage4-athletic',
      title: '运动整合',
      description: '在运动中维持IAP（腹内压）。',
      stage: 4,
      durationMin: 20,
      pattern: { inhale: 4, hold1: 0, exhale: 4, hold2: 0 },
      technique: '呼吸与深蹲/动作同步。下蹲吸气，起立呼气。',
      benefit: '核心稳定性与爆发力。'
    }
  ]
};

const ENCYCLOPEDIA_CONTENT_EN: ArticleSection[] = [
  {
    title: '1. Introduction',
    content: `Respiration is the most fundamental physiological process. However, modern lifestyles have led to a degradation from efficient diaphragmatic breathing to inefficient thoracic breathing.
    
    This shift affects the autonomic nervous system, heart rate variability (HRV), and core stability. Re-establishing diaphragmatic dominance is critical for health and performance.`
  },
  {
    title: '2. Functional Anatomy',
    content: `The Diaphragm is the core engine. It is a parachute-shaped muscle separating the thoracic and abdominal cavities.
    
    **Mechanism:**
    During inhalation, the diaphragm contracts and flattens downward. This increases thoracic volume (lowering pressure to draw air in) and increases intra-abdominal pressure (pushing the belly out).
    
    **Comparison:**
    *   **Diaphragmatic:** Lower lobe ventilation (high blood flow), Vagus nerve stimulation, efficient.
    *   **Thoracic:** Upper lobe ventilation (poor blood flow), Sympathetic (stress) activation, inefficient.`
  },
  {
    title: '3. Clinical Applications',
    content: `**COPD & Asthma:**
    Diaphragmatic breathing reduces air trapping and work of breathing. It restores the length-tension relationship of the diaphragm.
    
    **Mental Health:**
    Acts as a physiological switch for stress. Slow breathing activates the Vagus nerve, reducing cortisol and stopping panic loops.
    
    **Pain Management:**
    Modulates pain perception via the Gate Control Theory and reduces central sensitization.`
  },
  {
    title: '4. Sports Performance',
    content: `**Core Stability:**
    Intra-abdominal Pressure (IAP) acts as a rigid cylinder for the spine.
    
    **Valsalva Maneuver:**
    Holding breath creates max stability for 1RM lifts but spikes blood pressure.
    
    **Recovery:**
    Nasal breathing post-exercise increases Nitric Oxide uptake and accelerates Heart Rate Recovery via parasympathetic reactivation.`
  },
  {
    title: '5. Vocal Arts (Appoggio)',
    content: `In Bel Canto singing, *Appoggio* (to lean) is the mastery of breath.
    
    Unlike passive relaxation, it involves "inspiratory hold" during exhalation—keeping the rib cage expanded while controlling the diaphragm's ascent to maintain steady subglottic pressure.`
  }
];

const ENCYCLOPEDIA_CONTENT_JA: ArticleSection[] = [
  {
    title: '1. 導入',
    content: `呼吸は最も基本的な生理学的プロセスです。しかし、現代のライフスタイルは、効率的な横隔膜呼吸から非効率的な胸式呼吸への退化を招いています。
    
    この変化は、自律神経系、心拍変動（HRV）、および体幹の安定性に影響を与えます。横隔膜の優位性を再確立することは、健康とパフォーマンスにとって重要です。`
  },
  {
    title: '2. 機能解剖学',
    content: `横隔膜はコアエンジンです。それは胸腔と腹腔を隔てるパラシュートのような形をした筋肉です。
    
    **メカニズム:**
    吸気中、横隔膜は収縮して下方に平らになります。これにより、胸腔容積が増加し（圧力が下がり空気を引き込む）、腹腔内圧が増加します（腹部を押し出す）。
    
    **比較:**
    *   **横隔膜:** 下葉換気（血流が多い）、迷走神経刺激、効率的。
    *   **胸式:** 上葉換気（血流が少ない）、交感神経（ストレス）活性化、非効率的。`
  },
  {
    title: '3. 臨床応用',
    content: `**COPD & 喘息:**
    横隔膜呼吸は空気の滞留と呼吸仕事量を減らします。横隔膜の長さ-張力関係を回復させます。
    
    **メンタルヘルス:**
    ストレスに対する生理学的なスイッチとして機能します。ゆっくりとした呼吸は迷走神経を活性化し、コルチゾールを減らし、パニックループを止めます。
    
    **疼痛管理:**
    ゲートコントロール理論を通じて痛みの知覚を調整し、中枢性感作を軽減します。`
  },
  {
    title: '4. スポーツパフォーマンス',
    content: `**体幹の安定性:**
    腹腔内圧（IAP）は背骨のための剛性シリンダーとして機能します。
    
    **バルサルバ法:**
    息を止めることで1RMリフトの最大安定性を生み出しますが、血圧を急上昇させます。
    
    **回復:**
    運動後の鼻呼吸は一酸化窒素の取り込みを増やし、副交感神経の再活性化を通じて心拍数の回復を加速させます。`
  },
  {
    title: '5. 声楽 (アッポッジョ)',
    content: `ベルカント唱法において、*Appoggio*（支え）は呼吸の習得です。
    
    受動的なリラクゼーションとは異なり、呼気中の「吸気傾向」を含みます。つまり、安定した声門下圧を維持するために横隔膜の上昇を制御しながら、胸郭を拡張し続けることです。`
  }
];

const ENCYCLOPEDIA_CONTENT_ZH: ArticleSection[] = [
  {
    title: '1. 简介',
    content: `呼吸是最基本的生理过程。然而，现代生活方式导致呼吸模式从高效的膈肌呼吸退化为低效的胸式呼吸。
    
    这种转变影响自主神经系统、心率变异性（HRV）和核心稳定性。重建膈肌的主导地位对健康和表现至关重要。`
  },
  {
    title: '2. 功能解剖学',
    content: `膈肌是核心引擎。它是分隔胸腔和腹腔的降落伞状肌肉。
    
    **机制：**
    吸气时，膈肌收缩并向下变平。这增加了胸腔体积（降低压力以吸入空气）并增加腹内压（将腹部向外推）。
    
    **比较：**
    *   **膈肌呼吸：** 下叶通气（高血流量），迷走神经刺激，高效。
    *   **胸式呼吸：** 上叶通气（低血流量），交感神经（压力）激活，低效。`
  },
  {
    title: '3. 临床应用',
    content: `**COPD与哮喘：**
    膈肌呼吸减少空气滞留和呼吸功。它恢复膈肌的长度-张力关系。
    
    **心理健康：**
    作为压力的生理开关。缓慢呼吸激活迷走神经，降低皮质醇并停止恐慌循环。
    
    **疼痛管理：**
    通过门控理论调节疼痛感知并减少中枢敏化。`
  },
  {
    title: '4. 运动表现',
    content: `**核心稳定性：**
    腹内压（IAP）充当脊柱的刚性圆柱体。
    
    **瓦尔萨尔瓦动作（憋气）：**
    屏住呼吸可为极限举重创造最大稳定性，但会使血压飙升。
    
    **恢复：**
    运动后的鼻呼吸增加一氧化氮的摄取，并通过副交感神经的重新激活加速心率恢复。`
  },
  {
    title: '5. 声乐艺术 (Appoggio)',
    content: `在美声唱法中，*Appoggio*（依靠/支撑）是呼吸的精髓。
    
    与被动放松不同，它涉及呼气期间的“吸气保持”——即在控制膈肌上升以维持稳定的声门下压的同时，保持胸廓扩张。`
  }
];

export const ENCYCLOPEDIA_CONTENT: Record<Language, ArticleSection[]> = {
  en: ENCYCLOPEDIA_CONTENT_EN,
  ja: ENCYCLOPEDIA_CONTENT_JA,
  zh: ENCYCLOPEDIA_CONTENT_ZH
};

export const SYSTEM_INSTRUCTION = `
You are an expert physiologist and breathing coach specializing in Diaphragmatic Breathing mechanics. 
Your knowledge base is strictly derived from the provided research report on "Diaphragmatic Breathing Dynamics".
Key concepts:
- Physiology: Diaphragm acts as a piston. Flattening = Inhalation.
- Vagus Nerve: Stimulated by deep slow breathing, improving HRV.
- Thoracic vs Diaphragmatic: Thoracic is fight/flight; Diaphragmatic is rest/digest.
- Training Stages: 1. Awareness (Supine), 2. 3D Expansion (Bucket Handle), 3. Functional (4-7-8, Box), 4. Integration (Athletic).
- Clinical: Helps COPD, Anxiety, GERD, Chronic Pain.
- Sports: Valsalva for max load, functional bracing for reps.
- Vocal: Appoggio technique (inspiratory tendency during exhalation).

Answer user questions concisely and professionally. If the user asks in a specific language, respond in that language.
`;