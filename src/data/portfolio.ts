export type Locale = "en" | "zh";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  code: string;
  id: string;
  name: string;
  status: string;
  subtitle: string;
  summary: string;
  repoUrl: string;
  repoLabel: string;
  accent: "ref" | "ghost";
  tags: string[];
  metrics: ProjectMetric[];
  highlights: string[];
  roadmap: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  location: string;
  role: string;
  context: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  period: string;
  school: string;
  degree: string;
  lab?: string;
}

export interface ResearchItem {
  badge: string;
  period: string;
  title: string;
  venue: string;
  summary: string;
}

export interface StackCategory {
  code: string;
  title: string;
  items: string[];
}

export interface PortfolioCopy {
  nav: {
    projects: string;
    experience: string;
    research: string;
    contact: string;
    themeLight: string;
    themeDark: string;
  };
  hero: {
    kicker: string;
    name: string;
    location: string;
    headline: string;
    bio: string;
    focusLabel: string;
    focusTags: string[];
    primaryCta: string;
    secondaryCta: string;
    specs: { label: string; value: string }[];
  };
  widget: {
    instrumentCode: string;
    title: string;
    refLegend: string;
    ghostLegend: string;
    delayLabel: string;
    autoAlign: string;
    reset: string;
    slipLabel: string;
    slipOn: string;
    slipOff: string;
    play: string;
    pause: string;
    ch1Label: string;
    ch2Label: string;
    ch3Label: string;
    statusLagSlip: string;
    statusLagOnly: string;
    statusSlipIsolated: string;
    statusAligned: string;
    caption: string;
    slipCallout: string;
  };
  sections: {
    projects: { code: string; title: string; subtitle: string };
    architecture: { label: string; caption: string };
    experience: { code: string; title: string; subtitle: string };
    research: { code: string; title: string; subtitle: string };
    stack: { code: string; title: string; subtitle: string };
    contact: { code: string; title: string; subtitle: string };
  };
  projectUi: {
    expandSpec: string;
    collapseSpec: string;
    architectureHighlights: string;
    nextMilestone: string;
    viewRepo: string;
  };
  projects: ProjectItem[];
  experience: ExperienceItem[];
  educationTitle: string;
  publicationsTitle: string;
  education: EducationItem[];
  research: ResearchItem[];
  stack: StackCategory[];
  contact: {
    lead: string;
    copyEmail: string;
    copied: string;
    links: { label: string; handle: string; href: string; external?: boolean }[];
  };
  footer: {
    builtWith: string;
    status: string;
  };
}

export const PORTFOLIO_DATA: Record<Locale, PortfolioCopy> = {
  en: {
    nav: {
      projects: "Projects",
      experience: "Experience",
      research: "Research",
      contact: "Contact",
      themeLight: "Warm Lab",
      themeDark: "Telemetry Dark",
    },
    hero: {
      kicker: "SYS.PROFILE // ROBOTICS SIMULATION & REAL-TIME SYSTEMS",
      name: "Tian Ye",
      location: "Shanghai, China",
      headline:
        "Building physically grounded simulation, verification, and Sim2Real systems.",
      bio: "I'm deeply passionate about real-time systems, physics simulation, and embodied AI—driven by the belief that well-crafted code can step off the screen and reshape the physical world. Right now, I'm building LeRUA and SimDiff to make multi-engine simulation (MuJoCo / Isaac Lab) more faithful, verifiable, and ready for real robotic hardware.",
      focusLabel: "Active Focus",
      focusTags: [
        "Sim2Real Infrastructure",
        "Multi-Engine RL Envs",
        "Physics & Contact Fidelity",
        "Real-Time C++ / Python",
      ],
      primaryCta: "Explore LeRUA & SimDiff",
      secondaryCta: "Get in Touch",
      specs: [
        { label: "BASE", value: "Shanghai · UTC+8" },
        { label: "DEGREE", value: "M.S. CS & B.E. Instrumentation (SJTU)" },
        { label: "HARDWARE", value: "Seeed B601-RS · Orbbec Gemini 2" },
        { label: "FOCUS", value: "MuJoCo · Isaac Lab · Sim2Real" },
      ],
    },
    widget: {
      instrumentCode: "SIMDIFF // INTERACTIVE TRACE",
      title: "Ch1 Delay Alignment & Slip Isolation",
      refLegend: "REF (MuJoCo)",
      ghostLegend: "GHOST (Cand)",
      delayLabel: "Ch1 Control Latency",
      autoAlign: "Auto-Align (--compensate-delay)",
      reset: "Reset +66.7ms",
      slipLabel: "Contact Slip Fault",
      slipOn: "Injected",
      slipOff: "Nominal",
      play: "Play",
      pause: "Pause",
      ch1Label: "CH1 · DELAY",
      ch2Label: "CH2 · TCP RMSE",
      ch3Label: "VERDICT",
      statusLagSlip: "LAG + SLIP",
      statusLagOnly: "LATENCY GAP",
      statusSlipIsolated: "SLIP ISOLATED",
      statusAligned: "ALIGNED",
      caption:
        "Modeled after SimDiff's real B601-RS E2E trace (+66.7 ms injected lag + low-friction grasp slip). Drag delay to 0 ms to separate timing error from residual contact mechanics.",
      slipCallout: "SLIP DETECTED",
    },
    sections: {
      projects: {
        code: "01 // SELECTED SYSTEMS",
        title: "Embodied Simulation & Verification",
        subtitle:
          "Two decoupled repositories linked by a unified telemetry contract (SimDiff Trace v1), built for reproducible multi-engine physics benchmarking and safe hardware deployment.",
      },
      architecture: {
        label: "SYSTEM TOPOLOGY // LERUA ↔ SIMDIFF TRACE V1 ↔ SIMDIFF",
        caption:
          "Engine-agnostic data contract decoupling MuJoCo, Isaac Lab, and B601-RS hardware from gap attribution and parameter calibration.",
      },
      experience: {
        code: "02 // EXPERIENCE",
        title: "Real-Time Systems & Engine Engineering",
        subtitle:
          "Four years building high-concurrency C++ interactive simulation architectures, deterministic authority sync, and performance-critical pipelines.",
      },
      research: {
        code: "03 // EDUCATION & RESEARCH",
        title: "Academic Foundation",
        subtitle:
          "Bridging instrumentation & control engineering with computer vision and machine intelligence at Shanghai Jiao Tong University.",
      },
      stack: {
        code: "04 // TECHNICAL MATRIX",
        title: "Core Stack & Instrumentation",
        subtitle:
          "Tools used across physics simulation, real-time C++ runtimes, RGB-D perception, and automated verification.",
      },
      contact: {
        code: "05 // CONTACT",
        title: "Open to Robotics Simulation & Sim2Real Roles",
        subtitle:
          "Interested in Simulation R&D, Robotics RL Environment & Benchmark Infrastructure, and Embodied Sim2Real engineering.",
      },
    },
    projectUi: {
      expandSpec: "Technical Spec & Status",
      collapseSpec: "Hide Spec",
      architectureHighlights: "Verified Architecture & Implementation",
      nextMilestone: "Active Sprint Track",
      viewRepo: "GitHub",
    },
    projects: [
      {
        code: "SYS-01",
        id: "lerua",
        name: "LeRUA",
        status: "Active · v0.2.12",
        subtitle:
          "Shadow-Sim Guarded Sim2Real Framework & Multi-Engine RL Environment for Robot-Use Agents",
        summary:
          "Transfers large-scale authoritative server verification ('Client Prediction + Authoritative Server') to embodied robotics. Every agent or policy command is verified inside a calibrated MuJoCo Shadow-Sim digital twin before reaching a 125 Hz MIT real hardware loop on Seeed reBot Arm B601-RS + wrist Orbbec Gemini 2 RGB-D.",
        repoUrl: "https://github.com/maxytian/LeRUA",
        repoLabel: "maxytian/LeRUA",
        accent: "ref",
        tags: [
          "MuJoCo",
          "BaseRobotEnv",
          "MCP Server",
          "B601-RS CAN",
          "Orbbec Gemini 2",
          "Python",
        ],
        metrics: [
          { label: "Offline Tests", value: "121 passed" },
          { label: "Asset Sanity Drift", value: "0.0133 mm" },
          { label: "Single-Env Physics", value: "1,250–1,506 FPS" },
          { label: "Hardware Loop", value: "125 Hz MIT" },
        ],
        highlights: [
          "6-Level Shadow-Sim Guardrail: multi-seed 6-DoF IK + 125 Hz Min-Jerk interpolation, joint limits, full-body & wrist camera/cable collision envelopes (8 mm hardware clearance), TCP/payload OBB fence, and mj_inverse continuous torque verification with structured failure diagnostics.",
          "Unified BaseRobotEnv & Forward Contact Dynamics: MuJoCoRobotEnv running real mj_step() with explicit 18-pair condim=6 contact pairs, non-destructive MjSpec composition (SHA-256 locked upstream XML), hot-swappable apply_physics_config(), and automated check_asset_sanity().",
          "Defense-in-Depth Real Bringup & MCP Runtime: read-only CAN default, zero-jump enable, gravity feedforward + clamped anti-sag Ki, watchdogs, hard-latched E-Stop, eye-in-hand calibration, 60 Hz preview-before-exec viewer, and an 8-tool standard MCP server.",
        ],
        roadmap:
          "Extending BaseRobotEnv with GPU-parallel IsaacLabRobotEnv (PhysX) on RTX 5090, throughput scaling benchmarks (64–1024 envs), and controlled 3×30 real-robot policy ablations.",
      },
      {
        code: "SYS-02",
        id: "simdiff",
        name: "SimDiff",
        status: "Active · v0.1.0 · Apache-2.0",
        subtitle:
          "Engine-Agnostic Sim2Real & Sim2Sim Interactive Verifier, 3-Channel Gap Attribution & Auto-SysID Toolkit",
        summary:
          "Built around a single standardized telemetry contract—SimDiff Trace v1 (meta.json + telemetry.parquet + rgb.mp4)—to diagnose Sim-vs-Real and cross-engine Sim2Sim (MuJoCo vs. Isaac Lab) discrepancies with zero simulator lock-in and instant zero-hardware CLI demos.",
        repoUrl: "https://github.com/maxytian/SimDiff",
        repoLabel: "maxytian/SimDiff",
        accent: "ghost",
        tags: [
          "SimDiff Trace v1",
          "Rerun 3D",
          "DINOv2",
          "PyArrow / Parquet",
          "Sim2Sim CI",
          "NumPy FK",
        ],
        metrics: [
          { label: "Delay Recovery", value: "+66.37–66.77 ms" },
          { label: "DINOv2 (RTX 5090)", value: "1.92 ms / frame" },
          { label: "Analytic 6-DoF FK", value: "< 0.001 mm" },
          { label: "Zero-GPU Tests", value: "20 passed" },
        ],
        highlights: [
          "Three-Channel Gap Attribution: (Ch1) sub-sample parabolic cross-correlation for ms-level latency & stiction deadzone; (Ch2) joint/TCP RMSE, contact force shortfall, and grasp-slip divergence timestamps; (Ch3) pluggable DINOv2 (dinov2_vits14) 8×8 spatial cosine heatmaps.",
          "3D Ghost-Arm Overlay Replay: pure-NumPy analytic FK (<0.001 mm vs. MuJoCo TCP) driving synchronized Rerun multi-panel blueprints (Reference vs. Ghost arm, calibrated camera frustum, RGB heatmap, and --compensate-delay residual isolation).",
          "Batch Sim2Sim & Statistical CI Reports: simdiff compare-batch and simdiff eval-report generate zero-CDN standalone HTML reports with exact Wilson 95% confidence intervals, confusion matrices, P95 error distributions, and Pearson r / Spearman ρ correlation scatter plots.",
        ],
        roadmap:
          "Adding CMA-ES gray-box Auto-SysID (delay, response, deadzone, contact friction) writing verified parameter patches back to MJCF/USD, plus cross-engine Isaac Lab vs. MuJoCo batch reports.",
      },
    ],
    experience: [
      {
        period: "2022.04 – Present",
        company: "Tencent Technology (Shanghai)",
        location: "Shanghai",
        role: "Real-Time Simulation & C++ Systems Engineer",
        context: "Large-scale UE4 real-time interactive virtual world",
        bullets: [
          "Architected core C++ / Unreal Engine 4 real-time kinematics, state machines, and multi-agent interaction systems for dense interactive scenes.",
          "Designed Dedicated Server (DS) authoritative state synchronization with client-side prediction and server reconciliation—directly inspiring LeRUA's Shadow-Sim predictive verification pattern for embodied control.",
          "Profiled and optimized server/client CPU budgets, memory footprints, network payload bandwidth, and tail-latency (low-FPS) spikes under high-concurrency multi-agent load.",
          "Built cross-device input abstraction pipelines (keyboard/mouse & controller combos) and Python + Engine visual debugging and automation tools to accelerate iteration.",
        ],
        tags: [
          "C++",
          "Unreal Engine 4",
          "Authoritative Sync",
          "CPU & Memory Profiling",
          "Python Tooling",
        ],
      },
      {
        period: "2021.05 – 2021.08",
        company: "Electronic Arts (EA, Shanghai)",
        location: "Shanghai",
        role: "Software Engineering Intern",
        context: "Real-time 3D asset tooling & C++ pipeline acceleration",
        bullets: [
          "Built a Unity3D interactive 3D asset preview & inspection tool supporting rapid character/model switching for production pipelines.",
          "Implemented a multithreaded C++ parser to convert structured HTML specifications into FBX 3D assets, significantly accelerating preview generation latency.",
        ],
        tags: ["C++ Multithreading", "Unity3D", "FBX Asset Pipeline"],
      },
    ],
    educationTitle: "Education",
    publicationsTitle: "Research & Publications",
    education: [
      {
        period: "2019 – 2022",
        school: "Shanghai Jiao Tong University (SJTU)",
        degree: "M.S. in Computer Science and Technology",
        lab: "Center for Brain-like Computing and Machine Intelligence (BCMI), SEIEE",
      },
      {
        period: "2013 – 2017",
        school: "Shanghai Jiao Tong University (SJTU)",
        degree: "B.E. in Measurement & Control Technology and Instruments",
        lab: "School of Electronic Information and Electrical Engineering (SEIEE)",
      },
    ],
    research: [
      {
        badge: "JOURNAL · CVIU",
        period: "2021.09 – 2022.03",
        title:
          "Efficient dual attention SlowFast networks for video action recognition",
        venue: "Computer Vision and Image Understanding (2nd Author)",
        summary:
          "Designed a dual-attention SlowFast spatio-temporal architecture improving efficiency and accuracy for video action recognition.",
      },
      {
        badge: "NSFC PROJECT",
        period: "2019 – 2021",
        title: "Unsupervised Video Anomaly Detection in Railway Surveillance",
        venue: "National Natural Science Foundation of China (NSFC) Research",
        summary:
          "Built a deep encoder-decoder video anomaly detection pipeline enhanced with memory-augmented modules for unlabeled surveillance streams.",
      },
    ],
    stack: [
      {
        code: "01",
        title: "Simulation & Robotics",
        items: [
          "MuJoCo (MjSpec / mj_step)",
          "Isaac Lab / PhysX (USD)",
          "6-DoF IK & Min-Jerk",
          "Eye-in-Hand Calibration",
          "MIT CAN Control (125 Hz)",
          "MCP (Robot-Use Agents)",
        ],
      },
      {
        code: "02",
        title: "Systems & Languages",
        items: [
          "C++ (Modern / Multithreading)",
          "Python 3.12 (NumPy / SciPy)",
          "Unreal Engine 4 / 5",
          "Dedicated Server Sync",
          "CPU / Memory Profiling",
          "Linux / Git / Docker",
        ],
      },
      {
        code: "03",
        title: "Perception & Learning",
        items: [
          "PyTorch / timm (CUDA)",
          "DINOv2 Spatial Features",
          "Orbbec Gemini 2 RGB-D",
          "OpenCV / 3D Deprojection",
          "Video Action Recognition",
          "ACT / Imitation Pipelines",
        ],
      },
      {
        code: "04",
        title: "Verification & Tooling",
        items: [
          "Rerun SDK (3D Replay)",
          "PyArrow / Parquet",
          "pytest & Ruff CI",
          "Wilson CI / Sim-Real Corr.",
          "TypeScript / Next.js",
          "HTML / SVG Reporting",
        ],
      },
    ],
    contact: {
      lead: "Currently focused on Embodied AI Simulation, Sim2Real Verification, and Robotics RL Infrastructure. Always happy to discuss physics engines, benchmark fidelity, or engineering roles.",
      copyEmail: "Copy Email",
      copied: "Copied",
      links: [
        {
          label: "GITHUB",
          handle: "github.com/maxytian",
          href: "https://github.com/maxytian",
          external: true,
        },
        {
          label: "LERUA REPO",
          handle: "maxytian/LeRUA",
          href: "https://github.com/maxytian/LeRUA",
          external: true,
        },
        {
          label: "SIMDIFF REPO",
          handle: "maxytian/SimDiff",
          href: "https://github.com/maxytian/SimDiff",
          external: true,
        },
        {
          label: "EMAIL",
          handle: "spockstan@gmail.com",
          href: "mailto:spockstan@gmail.com",
          external: false,
        },
      ],
    },
    footer: {
      builtWith: "maxytian.xyz · Warm Swiss Lab",
      status: "SHANGHAI · ROBOTICS SIMULATION & SIM2REAL",
    },
  },
  zh: {
    nav: {
      projects: "核心项目",
      experience: "工程经历",
      research: "教育与科研",
      contact: "联系",
      themeLight: "暖白实验",
      themeDark: "遥测暗色",
    },
    hero: {
      kicker: "SYS.PROFILE // 具身仿真研发与实时系统工程",
      name: "田野 · Tian Ye",
      location: "中国 · 上海",
      headline: "构建高物理可信度的仿真引擎基础设施、验证闭环与 Sim2Real 系统。",
      bio: "我对实时系统、物理仿真与具身智能充满热情，始终相信好的代码不止运行在屏幕里，更能真正走进并改变现实世界。目前我正在打造 LeRUA 与 SimDiff 两个开源项目，探索如何让多物理引擎仿真（MuJoCo / Isaac Lab）更可信、可验证，并可靠地连接真实机器人硬件。",
      focusLabel: "当前聚焦",
      focusTags: [
        "Sim2Real 基础设施",
        "多引擎 RL 仿真环境",
        "接触物理与资产保真",
        "实时 C++ / Python 系统",
      ],
      primaryCta: "查看 LeRUA & SimDiff",
      secondaryCta: "联系我",
      specs: [
        { label: "坐标", value: "上海 · UTC+8" },
        { label: "教育", value: "上海交大 计算机硕士 / 测控本科" },
        { label: "真机平台", value: "Seeed B601-RS · Orbbec Gemini 2" },
        { label: "技术主线", value: "MuJoCo · Isaac Lab · Sim2Real" },
      ],
    },
    widget: {
      instrumentCode: "SIMDIFF // 交互式轨迹验证",
      title: "Ch1 延迟对齐与接触滑脱隔离",
      refLegend: "参考臂 (MuJoCo)",
      ghostLegend: "幽灵臂 (候选轨迹)",
      delayLabel: "Ch1 控制链路延迟",
      autoAlign: "自动对齐 (--compensate-delay)",
      reset: "重置 +66.7ms",
      slipLabel: "接触滑脱故障",
      slipOn: "已注入",
      slipOff: "正常抓取",
      play: "播放",
      pause: "暂停",
      ch1Label: "CH1 · 延迟估计",
      ch2Label: "CH2 · TCP 误差",
      ch3Label: "诊断结论",
      statusLagSlip: "延迟 + 滑脱",
      statusLagOnly: "时序延迟偏移",
      statusSlipIsolated: "已隔离接触滑脱",
      statusAligned: "轨迹重合",
      caption:
        "基于 SimDiff 真实 B601-RS 端到端实验（注入 +66.7 ms 延迟与低摩擦抓取滑脱）建模。将延迟拉回 0 ms，可直观验证延迟补偿后如何隔离残余接触动力学偏差。",
      slipCallout: "检测到抓持滑脱",
    },
    sections: {
      projects: {
        code: "01 // 核心开源系统",
        title: "具身仿真环境与 Sim2Real 验证工具链",
        subtitle:
          "以统一遥测契约（SimDiff Trace v1）解耦的双开源仓库，面向可复现的多引擎物理评测与安全真机闭环部署。",
      },
      architecture: {
        label: "系统拓扑 // LERUA ↔ SIMDIFF TRACE V1 ↔ SIMDIFF",
        caption:
          "通过引擎无关的标准化数据契约，将 MuJoCo、Isaac Lab 与 B601-RS 真机日志解耦接入三通道归因与参数校准闭环。",
      },
      experience: {
        code: "02 // 工程经历",
        title: "大规模实时仿真与 C++ 系统工程",
        subtitle:
          "四年高并发 C++ 实时交互架构、权威服务端同步及 CPU/内存/网络底层性能调优实战经验。",
      },
      research: {
        code: "03 // 教育与科研",
        title: "学术背景与论文研究",
        subtitle:
          "上海交通大学电院本硕，兼具测控仪器底层控制素养与计算机视觉/深度学习科研训练。",
      },
      stack: {
        code: "04 // 技术矩阵",
        title: "核心技术栈与实验平台",
        subtitle:
          "覆盖物理仿真求解、高性能 C++/Python 系统、RGB-D 感知标定与自动化统计验证。",
      },
      contact: {
        code: "05 // 联系与投递",
        title: "正在关注具身仿真研发与 Sim2Real 基础设施机会",
        subtitle:
          "主攻仿真研发工程师、Robotics RL Environment & Benchmark Infrastructure 等方向，欢迎随时交流技术或岗位机会。",
      },
    },
    projectUi: {
      expandSpec: "展开技术规格与进展",
      collapseSpec: "收起规格",
      architectureHighlights: "已验证架构与核心实现",
      nextMilestone: "当前冲刺路线",
      viewRepo: "GitHub 仓库",
    },
    projects: [
      {
        code: "SYS-01",
        id: "lerua",
        name: "LeRUA",
        status: "持续迭代 · v0.2.12",
        subtitle:
          "基于 Shadow-Sim 物理护栏的 Sim2Real 框架与多引擎统一 RL 仿真环境",
        summary:
          "将大规模分布式系统中的「客户端预测 + 权威服务端校验」架构引入具身控制：所有 Agent 或策略指令先经由标定后的 MuJoCo Shadow-Sim 数字孪生校验并实时 3D 预演，再下发至 Seeed reBot Arm B601-RS + 腕部 Orbbec Gemini 2 RGB-D 的 125 Hz MIT 真机控制闭环。",
        repoUrl: "https://github.com/maxytian/LeRUA",
        repoLabel: "maxytian/LeRUA",
        accent: "ref",
        tags: [
          "MuJoCo",
          "BaseRobotEnv",
          "MCP Server",
          "B601-RS CAN",
          "Orbbec Gemini 2",
          "Python",
        ],
        metrics: [
          { label: "离线单测回归", value: "121 passed" },
          { label: "静置穿透 / 漂移", value: "0.0133 mm" },
          { label: "单环境纯物理吞吐", value: "1,250–1,506 FPS" },
          { label: "真机控制周期", value: "125 Hz MIT" },
        ],
        highlights: [
          "6 级 Shadow-Sim 物理护栏：多初值 6-DoF IK + 125 Hz Min-Jerk 插值、硬件关节限位、全身及腕部相机/线缆包络碰撞检测（8 mm 真机安全余量）、TCP/负载 OBB 围栏以及 mj_inverse 连续力矩校验，拦截时返回结构化诊断辅助 Agent 自纠正。",
          "统一 BaseRobotEnv 与前向接触环境：落地基于真实 mj_step() 的 MuJoCoRobotEnv（18 组显式 condim=6 接触对、只读 SHA-256 锁定上游资产的 MjSpec 动态拼装、apply_physics_config() 无重建热更新与 check_asset_sanity() 物理合法性断言）。",
          "纵深防御真机驱动与标准 MCP 运行时：默认只读 CAN 观测、零跳变使能、重力前馈 + 限幅抗下垂 Ki、看门狗与硬锁存急停；完整手眼标定流水线、60 Hz 执行前预演视窗以及 8 工具标准 MCP Server。",
        ],
        roadmap:
          "正在扩展基于 RTX 5090 的 GPU 并行 IsaacLabRobotEnv（PhysX）、64–1024 并行环境吞吐/显存压测，以及 3×30 受控真机策略消融闭环。",
      },
      {
        code: "SYS-02",
        id: "simdiff",
        name: "SimDiff",
        status: "持续迭代 · v0.1.0 · Apache-2.0",
        subtitle:
          "引擎无关的 Sim2Real & Sim2Sim 交互式验证器、三通道 Gap 归因与 Auto-SysID 工具链",
        summary:
          "围绕标准化遥测契约 SimDiff Trace v1（meta.json + telemetry.parquet + rgb.mp4）构建，零仿真器锁定，支持一行命令零硬件演示（simdiff demo），精准诊断真机 vs 仿真及跨物理引擎（MuJoCo vs Isaac Lab）的时序、动力学与视觉偏差。",
        repoUrl: "https://github.com/maxytian/SimDiff",
        repoLabel: "maxytian/SimDiff",
        accent: "ghost",
        tags: [
          "SimDiff Trace v1",
          "Rerun 3D",
          "DINOv2",
          "PyArrow / Parquet",
          "Sim2Sim CI",
          "纯 NumPy FK",
        ],
        metrics: [
          { label: "延迟恢复精度", value: "+66.37–66.77 ms" },
          { label: "DINOv2 (RTX 5090)", value: "1.92 ms / 帧" },
          { label: "纯 NumPy FK 误差", value: "< 0.001 mm" },
          { label: "零 GPU 离线单测", value: "20 passed" },
        ],
        highlights: [
          "三通道 Gap 归因引擎：Ch1 亚采样抛物线互相关毫秒级延迟与死区估计；Ch2 逐关节与 TCP 3D RMSE、法向接触力缺口及抓持滑脱分叉时刻定位；Ch3 可插拔 DINOv2（dinov2_vits14）8×8 空间余弦热力图。",
          "Rerun 3D 幽灵臂叠影回放：纯 NumPy 解析 6-DoF 正运动学（与 MuJoCo 误差 <0.001 mm），同屏叠加参考臂（青）与幽灵臂（橙）、标定相机视锥与 RGB 热力图，支持 --compensate-delay 补偿延迟后隔离残余接触误差。",
          "跨引擎批测与统计级 CI 报告：simdiff compare-batch 与 simdiff eval-report 输出零外链自包含 HTML 报告，内置精确 Wilson 95% 置信区间、混淆矩阵、P95 误差分布与 Pearson r / Spearman ρ 相关性散点图。",
        ],
        roadmap:
          "正在推进 CMA-ES 灰盒 Auto-SysID（延迟/响应/死区/接触摩擦辨识并自动写回 MJCF/USD 补丁），以及 Isaac Lab vs MuJoCo 跨引擎批量评测报告。",
      },
    ],
    experience: [
      {
        period: "2022.04 – 至今",
        company: "腾讯科技（上海）有限公司",
        location: "上海",
        role: "实时仿真与 C++ 系统研发工程师",
        context: "大规模 UE4 实时交互虚拟世界核心架构",
        bullets: [
          "基于 C++ 与 Unreal Engine 4，负责大规模实时交互场景下的 3C 运动学逻辑、多智能体状态机与复杂交互机制研发。",
          "基于 Dedicated Server（DS）架构设计高延迟环境下的「客户端预测 + 权威服务端校验」一致性状态同步模块——该模式直接沉淀为 LeRUA 的 Shadow-Sim 预测校验安全架构。",
          "主导高并发多人同屏场景下的服务端与客户端 CPU/内存/网络带宽及低帧（尾延迟）Profiling 调优，系统性定位并消除性能瓶颈。",
          "设计跨硬件多平台输入抽象系统，并基于 Python 与引擎工具链开发自动化调试与可视化工具，显著提升复杂状态排查效率。",
        ],
        tags: [
          "C++",
          "Unreal Engine 4",
          "权威状态同步",
          "CPU / 内存调优",
          "Python 自动化工具",
        ],
      },
      {
        period: "2021.05 – 2021.08",
        company: "艺电计算机软件（上海）有限公司（EA）",
        location: "上海",
        role: "软件研发实习生",
        context: "实时 3D 资产预览与 C++ 多线程管线加速",
        bullets: [
          "使用 Unity3D 搭建实时 3D 资产预览与检视工具，支持生产管线中多角色模型的快速加载与切换。",
          "使用 C++ 编写解析器将结构化 HTML 描述自动生成 FBX 3D 资产，并引入多线程并行机制显著降低资产预览耗时。",
        ],
        tags: ["C++ 多线程", "Unity3D", "FBX 资产管线"],
      },
    ],
    educationTitle: "教育背景",
    publicationsTitle: "科研与论文",
    education: [
      {
        period: "2019 – 2022",
        school: "上海交通大学（SJTU）",
        degree: "计算机科学与技术 · 工学硕士",
        lab: "电子信息与电气工程学院 · 仿脑计算与机器智能研究中心（BCMI）",
      },
      {
        period: "2013 – 2017",
        school: "上海交通大学（SJTU）",
        degree: "测控技术与仪器 · 工学学士",
        lab: "电子信息与电气工程学院（SEIEE）",
      },
    ],
    research: [
      {
        badge: "期刊论文 · CVIU",
        period: "2021.09 – 2022.03",
        title:
          "Efficient dual attention SlowFast networks for video action recognition",
        venue: "Computer Vision and Image Understanding（第二作者）",
        summary:
          "面向视频动作识别任务设计高效双注意力 SlowFast 时空网络结构，兼顾表征精度与推理效率。",
      },
      {
        badge: "国家自然基金项目",
        period: "2019 – 2021",
        title: "铁路监控视频场景无监督异常检测",
        venue: "国家自然科学基金科研项目",
        summary:
          "基于深度学习编码器-解码器框架实现无监督视频异常检测模型，并引入记忆网络模块提升复杂监控场景判别能力。",
      },
    ],
    stack: [
      {
        code: "01",
        title: "物理仿真与具身控制",
        items: [
          "MuJoCo (MjSpec / mj_step)",
          "Isaac Lab / PhysX (USD)",
          "6-DoF IK 与 Min-Jerk 规划",
          "Eye-in-Hand 手眼标定",
          "125 Hz MIT CAN 硬件闭环",
          "MCP (Robot-Use Agents)",
        ],
      },
      {
        code: "02",
        title: "系统工程与编程语言",
        items: [
          "C++（现代特性 / 多线程）",
          "Python 3.12 (NumPy / SciPy)",
          "Unreal Engine 4 / 5",
          "权威服务端同步架构",
          "CPU / 内存 / 尾延迟调优",
          "Linux / Git / Docker",
        ],
      },
      {
        code: "03",
        title: "感知视觉与算法基础",
        items: [
          "PyTorch / timm (CUDA)",
          "DINOv2 语义空间特征",
          "Orbbec Gemini 2 RGB-D",
          "OpenCV / 3D 深度反投影",
          "视频动作识别 (SlowFast)",
          "ACT / 模仿学习管线",
        ],
      },
      {
        code: "04",
        title: "验证可视化与工程质保",
        items: [
          "Rerun SDK (3D 叠影回放)",
          "PyArrow / Parquet",
          "pytest & Ruff 自动化回归",
          "Wilson CI / Sim-Real 相关性",
          "TypeScript / Next.js",
          "零外链 HTML / SVG 报告",
        ],
      },
    ],
    contact: {
      lead: "目前重点关注具身智能仿真研发、Sim2Real 验证工具链与 Robotics RL 基础设施相关岗位，欢迎随时联系交流技术或探讨合作。",
      copyEmail: "复制邮箱",
      copied: "已复制",
      links: [
        {
          label: "GITHUB",
          handle: "github.com/maxytian",
          href: "https://github.com/maxytian",
          external: true,
        },
        {
          label: "LERUA 仓库",
          handle: "maxytian/LeRUA",
          href: "https://github.com/maxytian/LeRUA",
          external: true,
        },
        {
          label: "SIMDIFF 仓库",
          handle: "maxytian/SimDiff",
          href: "https://github.com/maxytian/SimDiff",
          external: true,
        },
        {
          label: "电子邮箱",
          handle: "spockstan@gmail.com",
          href: "mailto:spockstan@gmail.com",
          external: false,
        },
      ],
    },
    footer: {
      builtWith: "maxytian.xyz · Warm Swiss Lab",
      status: "上海 · 具身仿真与实时系统",
    },
  },
};
