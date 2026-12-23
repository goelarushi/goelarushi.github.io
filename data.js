/* ------------------------------------------------------------------
   All the content that changes often lives in this one file.
   Edit it, commit, push — the page re-renders itself. No build step.
   ------------------------------------------------------------------ */

window.SITE = {
  /* Set your X handle (without the @) to show the X link and follow button. */
  xHandle: "goelarushi27",
  linkedin: "https://www.linkedin.com/in/arushi-goel27",

  /* UPDATES ---------------------------------------------------------
     One feed for everything. `source` is "news", "x" or "linkedin".
     For a post, paste its URL into `url` and a line or two of its text
     into `text`. Newest first is not required; the page sorts by date.
     date format: "YYYY-MM" or "YYYY-MM-DD".
     Example:
       { date: "2026-12-01", source: "x",
         url: "https://x.com/yourhandle/status/1234567890",
         text: "Audio-Visual Flamingo is out…" },
  ------------------------------------------------------------------- */
  updates: [
    { date: "2026-12", source: "news", text: "Two papers at NeurIPS 2026: Audio-Visual Flamingo and the MMOU benchmark for long, complex real-world videos.", url: "https://arxiv.org/abs/2607.16107" },
    { date: "2026-11", source: "news", text: "Think, Look, and Revise accepted to EMNLP 2026 as an oral presentation.", url: "https://arxiv.org/abs/2608.29374" },
    { date: "2026-09", source: "news", text: "Co-organizing the UniWorld workshop on universal representations for perception, reasoning and world modeling at ECCV 2026.", url: "https://uniworld-ai.github.io/" },
    { date: "2026-07", source: "news", text: "Audex released: a unified audio-text LLM that adds audio intelligence without regressing on text intelligence.", url: "https://arxiv.org/abs/2607.05196" },
    { date: "2026-06", source: "news", text: "Cosmos 3, NVIDIA's omnimodal world model for physical AI, is on arXiv.", url: "https://arxiv.org/abs/2606.02800" },
    { date: "2026-04", source: "news", text: "Audio Flamingo Next and Nemotron 3 Nano Omni are out.", url: "https://arxiv.org/abs/2604.10905" },
    { date: "2026-01", source: "news", text: "Three papers at ICLR 2026: Music Flamingo, OmniVinci and UALM. Speech-Hands accepted to ACL 2026.", url: "https://musicflamingo.github.io/" },
    { date: "2025-12", source: "news", text: "Audio Flamingo 3 presented as a NeurIPS 2025 Spotlight.", url: "https://audioflamingo3.github.io/" },
    { date: "2025-11", source: "news", text: "Nemotron Nano V2 VL released.", url: "https://arxiv.org/abs/2511.03929" },
    { date: "2025-07", source: "news", text: "ETTA presented at ICML 2025.", url: "https://arxiv.org/abs/2412.19351" },
    { date: "2025-04", source: "news", text: "Fugatto 1 presented at ICLR 2025.", url: "https://openreview.net/pdf?id=B2Fqu7Y2cd" },
    { date: "2024-07", source: "news", text: "Audio Flamingo presented at ICML 2024.", url: "https://arxiv.org/abs/2402.01831" },
    { date: "2023-12", source: "news", text: "Joined NVIDIA Research in London after completing my PhD at the University of Edinburgh." }
  ],

  /* PUBLICATIONS ----------------------------------------------------
     topics: audio | omni | vl | gen   (used by the filter buttons)
     selected: true  -> shown under "Selected"
     note: award / presentation type, shown as a highlighted badge
  ------------------------------------------------------------------- */
  publications: [
    { year: 2026, title: "Think, Look, and Revise: Inconsistency-Aware Visual Self-Correction in MLLMs", authors: "Yu Cheng, Arushi Goel, Hakan Bilen", venue: "EMNLP 2026", note: "Oral", topics: ["vl"], links: { Paper: "https://arxiv.org/abs/2608.29374" } },
    { year: 2026, selected: true, title: "Audio-Visual Flamingo: Open Audio-Visual Intelligence for Long and Complex Videos", authors: "Sreyan Ghosh†, Arushi Goel†, Kaousheik Jayakumar, Lasha Koroshinadze, Nishit Anand, Siddharth Gururani, Hanrong Ye, Pritam Biswas, Yuanhang Su, Ehsan Hosseini-Asl, Sang-gil Lee, Zhifeng Kong, Jaehyeon Kim, Sungwon Kim, S Sakshi, Ramani Duraiswami, Dinesh Manocha, Andrew Tao, Mohammad Shoeybi, Bryan Catanzaro, Ming-Yu Liu, Wei Ping", venue: "NeurIPS 2026", topics: ["omni", "audio"], links: { Paper: "https://arxiv.org/abs/2607.16107" } },
    { year: 2026, selected: true, title: "Audex: Unified Audio Intelligence Without Regressing on Text Intelligence", authors: "Zhifeng Kong, Sang-gil Lee, Jaehyeon Kim, Boxin Wang, Zihan Liu, Sungwon Kim, Yang Chen, Arushi Goel, Rajarshi Roy, Wenliang Dai, Zhuolin Yang, Yangyi Chen, Dongfu Jiang, Sreyan Ghosh, Tuomas Rintamaki, Andrew Tao, Jonathan Raiman, Mohammad Shoeybi, Bryan Catanzaro, Wei Ping", venue: "arXiv 2026", topics: ["audio"], links: { Paper: "https://arxiv.org/abs/2607.05196" } },
    { year: 2026, title: "Cosmos 3: Omnimodal World Models for Physical AI", authors: "NVIDIA, including Arushi Goel, et al.", venue: "arXiv 2026", topics: ["omni", "gen"], links: { Paper: "https://arxiv.org/abs/2606.02800" } },
    { year: 2026, title: "Benchmarking Single-Factor Physical Video-to-Audio Generation", authors: "Tingle Li, Siddharth Gururani, Kevin J. Shih, Gantavya Bhatt, Sang-gil Lee, Zhifeng Kong, Arushi Goel, Gopala Anumanchipalli, Ming-Yu Liu", venue: "arXiv 2026", topics: ["gen", "audio"], links: { Paper: "https://arxiv.org/abs/2605.30339" } },
    { year: 2026, selected: true, title: "Audio Flamingo Next: Next-Generation Open Audio-Language Models for Speech, Sound, and Music", authors: "Arushi Goel†, Sreyan Ghosh†, Sonal Kumar, Zhifeng Kong, Sang-gil Lee, Joao Felipe Santos, Rafael Valle, Wei Ping, Bryan Catanzaro", venue: "arXiv 2026", topics: ["audio"], links: { Paper: "https://arxiv.org/abs/2604.10905" } },
    { year: 2026, title: "NVIDIA Nemotron 3.5 Super and Lightning", authors: "NVIDIA, including Arushi Goel, et al.", venue: "Technical Report 2026", topics: ["vl"], links: { Report: "https://research.nvidia.com/labs/nemotron/Nemotron-3.5-Super-and-Lightning/" } },
    { year: 2026, selected: true, title: "Nemotron 3 Nano Omni: Efficient and Open Multimodal Intelligence", authors: "NVIDIA, including Arushi Goel, et al.", venue: "arXiv 2026", topics: ["omni"], links: { Paper: "https://arxiv.org/abs/2604.24954" } },
    { year: 2026, selected: true, title: "MMOU: A Massive Multi-Task Omni Understanding and Reasoning Benchmark for Long and Complex Real-World Videos", authors: "Arushi Goel, et al.", venue: "NeurIPS 2026", topics: ["omni"], links: { Paper: "https://arxiv.org/abs/2603.14145" } },
    { year: 2026, title: "Speech-Hands: A Self-Reflection Voice Agentic Approach to Speech Recognition and Audio Reasoning with Omni Perception", authors: "Zhen Wan, Chao-Han Huck Yang, Jinchuan Tian, Hanrong Ye, Ankita Pasad, S. Fu, Arushi Goel, et al.", venue: "ACL 2026", topics: ["audio", "omni"], links: { Paper: "https://arxiv.org/abs/2601.09413" } },
    { year: 2026, selected: true, title: "Music Flamingo: Scaling Music Understanding in Audio Language Models", authors: "Arushi Goel†, Sreyan Ghosh†, Lasha Koroshinadze, Zhifeng Kong, Sang-gil Lee, Joao Felipe Santos, Ramani Duraiswami, Dinesh Manocha, Wei Ping, Bryan Catanzaro", venue: "ICLR 2026", topics: ["audio"], links: { Project: "https://musicflamingo.github.io/", Demo: "https://huggingface.co/spaces/nvidia/music-flamingo" } },
    { year: 2026, selected: true, title: "OmniVinci: Enhancing Architecture and Data for Omni-Modal Understanding LLM", authors: "Arushi Goel†, H. Ye†, C.-H. Yang†, W. Huang, L. Zhu, Y. Su, S. Lin, A.-C. Cheng, Z. Wan, J. Tian, Y. Lou, et al.", venue: "ICLR 2026", topics: ["omni"], links: { Paper: "https://arxiv.org/abs/2510.15870" } },
    { year: 2026, title: "UALM: Unified Audio Language Model for Understanding, Generation and Reasoning", authors: "J. Tian, S.-G. Lee, Z. Kong, S. Ghosh, Arushi Goel, C.-H. Yang, W. Dai, Z. Liu, H. Ye, S. Watanabe, M. Shoeybi, et al.", venue: "ICLR 2026", topics: ["audio", "gen"], links: { Paper: "https://arxiv.org/abs/2510.12000" } },
    { year: 2025, selected: true, title: "Audio Flamingo 3: Advancing Audio Intelligence with Fully Open Large Audio Language Models", authors: "Arushi Goel†, Sreyan Ghosh†, Jaehyeon Kim, Sonal Kumar, Zhifeng Kong, Sang-gil Lee, Chao-Han Huck Yang, Ramani Duraiswami, Dinesh Manocha, Rafael Valle, Bryan Catanzaro", venue: "NeurIPS 2025", note: "Spotlight", topics: ["audio"], links: { Project: "https://audioflamingo3.github.io/", Paper: "https://arxiv.org/abs/2507.08128" } },
    { year: 2025, title: "NVIDIA Nemotron Nano V2 VL", authors: "NVIDIA, including Arushi Goel, et al.", venue: "arXiv 2025", topics: ["vl"], links: { Paper: "https://arxiv.org/abs/2511.03929" } },
    { year: 2025, title: "Audio Flamingo Sound-CoT: Improving Chain-of-Thought Reasoning in Sound Understanding", authors: "Zhifeng Kong, Arushi Goel, Joao Felipe Santos, Sreyan Ghosh, Rafael Valle, Wei Ping, Bryan Catanzaro", venue: "arXiv 2025", topics: ["audio"], links: { Paper: "https://arxiv.org/abs/2508.11818" } },
    { year: 2025, title: "Visually Interpretable Subtask Reasoning for Visual Question Answering", authors: "Yu Cheng, Arushi Goel, Hakan Bilen", venue: "CVPR Workshops 2025", topics: ["vl"], links: { Paper: "https://arxiv.org/abs/2505.08084" } },
    { year: 2025, selected: true, title: "Fugatto 1: Foundational Generative Audio Transformer Opus 1", authors: "Rafael Valle, Rohan Badlani, Zhifeng Kong, Sang-gil Lee, Arushi Goel, Sungwon Kim, Joao Felipe Santos, Shuqi Dai, Siddharth Gururani, Aya Aljafari, Alexander H. Liu, Kevin J. Shih, Ryan Prenger, Wei Ping, Chao-Han Huck Yang, Bryan Catanzaro", venue: "ICLR 2025", topics: ["gen", "audio"], links: { Paper: "https://openreview.net/pdf?id=B2Fqu7Y2cd" } },
    { year: 2025, title: "ETTA: Elucidating the Design Space of Text-to-Audio Models", authors: "Sang-gil Lee, Zhifeng Kong, Arushi Goel, Sungwon Kim, Rafael Valle, Bryan Catanzaro", venue: "ICML 2025", topics: ["gen", "audio"], links: { Paper: "https://arxiv.org/abs/2412.19351" } },
    { year: 2024, title: "OMCAT: Omni Context Aware Transformer", authors: "Arushi Goel, Karan Sapra, Matthieu Le, Rafael Valle, Bryan Catanzaro", venue: "arXiv 2024", topics: ["omni"], links: { Paper: "https://arxiv.org/abs/2410.12109" } },
    { year: 2024, selected: true, title: "Audio Flamingo: A Novel Audio Language Model with Few-Shot Learning and Dialogue Abilities", authors: "Zhifeng Kong, Arushi Goel, Rohan Badlani, Wei Ping, Rafael Valle, Bryan Catanzaro", venue: "ICML 2024", topics: ["audio"], links: { Paper: "https://arxiv.org/abs/2402.01831" } },
    { year: 2024, title: "Audio Dialogues: Dialogues Dataset for Audio and Music Understanding", authors: "Arushi Goel, Zhifeng Kong, Rafael Valle, Bryan Catanzaro", venue: "Interspeech Workshops 2024", topics: ["audio"], links: { Paper: "https://arxiv.org/abs/2404.07616" } },
    { year: 2024, title: "TiV-ODE: A Neural ODE-based Approach for Controllable Video Generation From Text-Image Pairs", authors: "Yucheng Xu, Nanbo Li, Arushi Goel, et al.", venue: "ICRA 2024", topics: ["gen"], links: { Paper: "https://arxiv.org/abs/2303.05323" } },
    { year: 2023, title: "Semi-supervised Multimodal Coreference Resolution in Image Narrations", authors: "Arushi Goel, Basura Fernando, Frank Keller, Hakan Bilen", venue: "EMNLP 2023", topics: ["vl"], links: { Paper: "https://arxiv.org/abs/2310.13619" } },
    { year: 2023, title: "Language-guided Robot Grasping: CLIP-based Referring Grasp Synthesis in Clutter", authors: "Georgios Tziafas, Yucheng Xu, Arushi Goel, Mohammadreza Kasaei, Zhibin Li, Hamidreza Kasaei", venue: "CoRL 2023", topics: ["vl"], links: { Paper: "https://openreview.net/forum?id=j2AQ-WJ_ze" } },
    { year: 2023, title: "Who Are You Referring To? Coreference Resolution in Image Narrations", authors: "Arushi Goel, Basura Fernando, Frank Keller, Hakan Bilen", venue: "ICCV 2023", topics: ["vl"], links: { Paper: "https://arxiv.org/abs/2211.14563" } },
    { year: 2023, title: "Encyclopedic VQA: Visual Questions about Detailed Properties of Fine-Grained Categories", authors: "Thomas Mensink*, Jasper Uijlings*, Lluis Castrejon, Arushi Goel, Felipe Cadar, Howard Zhou, Fei Sha, André Araujo, Vittorio Ferrari", venue: "ICCV 2023", topics: ["vl"], links: { Paper: "https://arxiv.org/abs/2306.09224" } },
    { year: 2022, title: "Not All Relations are Equal: Mining Informative Labels for Scene Graph Generation", authors: "Arushi Goel, Basura Fernando, Frank Keller, Hakan Bilen", venue: "CVPR 2022", topics: ["vl"], links: { Paper: "https://arxiv.org/abs/2111.13517" } },
    { year: 2022, title: "PARS: Pseudo-Label Aware Robust Sample Selection for Learning with Noisy Labels", authors: "Arushi Goel, Yunlong Jiao, Jordan Massiah", venue: "arXiv 2022", topics: [], links: { Paper: "https://arxiv.org/abs/2201.10836" } },
    { year: 2020, title: "Injecting Prior Knowledge into Image Caption Generation", authors: "Arushi Goel, Basura Fernando, Thanh-Son Nguyen, Hakan Bilen", venue: "ECCV Workshops 2020", note: "Oral", topics: ["vl"], links: { Paper: "https://arxiv.org/abs/1911.10082" } },
    { year: 2019, title: "An End-to-End Network for Generating Social Relationship Graphs", authors: "Arushi Goel, Keng Teck Ma, Cheston Tan", venue: "CVPR 2019", topics: ["vl"], links: { Paper: "https://arxiv.org/abs/1903.09784" } },
    { year: 2019, title: "A Multimodal LSTM for Predicting Listener Empathic Responses Over Time", authors: "Zong Xuan Tan, Arushi Goel, Thanh-Son Nguyen, Desmond C. Ong", venue: "IEEE FG Workshops 2019", topics: ["omni"], links: { Paper: "https://arxiv.org/abs/1812.04891" } },
    { year: 2019, title: "Semantic Roles in VerbNet and FrameNet: Statistical Analysis and Evaluation", authors: "Aliaksandr Huminski, Fiona Liausvia, Arushi Goel", venue: "CICLing 2019", topics: [], links: {} }
  ]
};
