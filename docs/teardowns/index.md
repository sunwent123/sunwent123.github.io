# 开源源码拆解

针对端侧推理引擎与流式语音框架，剥离胶水代码与兼容层，只保留核心调度链路、内存管理与关键数据结构，一图看懂真实工程实现。

## 拆解计划清单

| 项目 | 关注领域 | 拆解切入点 | 状态 |
| :--- | :--- | :--- | :--- |
| `llama.cpp` | 端侧 LLM 推理 | GGUF 内存映射、`ggml` 计算图构建、KV Cache 环状槽位与量化算子调度 | 规划中 |
| `vLLM` | 高吞吐服务化推理 | Continuous Batching 调度循环、PagedAttention 物理块映射与 Chunked Prefill | 规划中 |
| `faster-whisper` | 高效语音识别（ASR） | CTranslate2 推理封装、Batched/VAD 分段策略与流式时间戳对齐 | 规划中 |
| `Pipecat` | 实时全双工语音管线 | 异步 Frame Pipeline、Streaming ASR/LLM/TTS 串联与打断（Barge-in）状态机 | 规划中 |

## 阅读方式

每篇拆解固定包含三部分：

1. **端到端数据流图**：输入音频 / Token 到输出的首帧路径。
2. **关键源码路径**：精确到文件名与核心函数的调用链。
3. **工程取舍与性能边界**：为什么这样设计，以及在端侧或低延迟场景下的约束。
