# 个人简介网站 — 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为廖泰扬（桂林理工大学，自动化专业，27届应届毕业生）构建求职用单页面静态个人简介网站

**Architecture:** 纯静态 HTML/CSS/JS，单页面10板块滚动式，现代简约风格（深蓝#1a365d主色+白色背景），响应式适配三端

**Tech Stack:** HTML5 + CSS3 + Vanilla JS，零依赖

## Global Constraints

- 所有路径相对于项目根 `D:\claudecode_work\个人简介网站\`
- 配色：主色 #1a365d（深蓝），辅色 #2b6cb0（中蓝），强调色 #3182ce（亮蓝），背景渐变 #f7fafc → #edf2f7
- 字体：系统字体栈（-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif）
- 响应式断点：768px（平板）、480px（手机）
- 所有证书图片在 `images/` 目录下引用

---

## 文件结构

```
个人简介网站/
├── index.html          # 主页面（10个板块）
├── css/
│   └── style.css       # 全部样式（CSS变量 + 响应式）
├── js/
│   └── main.js         # 导航高亮、lightbox、滚动动画
├── images/             # 证书/奖状/照片等素材
│   ├── avatar.jpg      # 头像（待提供）
│   ├── 2022-2023年二等奖学金.jpg
│   ├── 2024-2025年三等奖学金.jpg
│   ├── CSDN.jpg
│   ├── 个人抖音号.jpg
│   ├── 先进个人.jpg
│   ├── 半程马拉松.jpg
│   ├── 微电影优秀奖.jpg
│   ├── 心理比赛"光影宿舍"优秀奖.jpg
│   ├── 文化创意省三.png
│   ├── 普通话二乙.jpg
│   ├── 机动车驾驶证.jpg
│   ├── 睿抗传统文化数字表达国三.jpg
│   ├── 睿抗传统文化数字表达省二.jpg
│   ├── 睿抗编程省三.jpg
│   ├── 蓝桥杯国优.jpg
│   ├── 蓝桥杯省一.jpg
│   └── 跑步协会外联部部长.jpg
├── 简历.pdf            # 可下载
├── 2024-2025年三等奖学金.pdf
└── 英语四级.pdf
```

---

### Task 1: 组织素材文件

**Files:**
- 将根目录下所有图片/PDF移动到 `images/` 子目录（保留 `简历.pdf` 在根目录供下载）

**Description:**
将所有证书、奖状图片统一放到 `images/` 目录，保持文件名不变，方便 HTML 引用。

- [ ] **Step 1: 移动图片文件到 images/**

```bash
cd "D:/claudecode_work/个人简介网站"
for f in *.jpg *.png; do mv "$f" images/ 2>/dev/null; done
mv 2024-2025年三等奖学金.pdf images/
mv 英语四级.pdf images/
```

- [ ] **Step 2: 验证文件结构**

```bash
ls images/ | wc -l  # 应该有 ~20 个文件
ls 简历.pdf          # 确认简历仍在根目录
```

---

### Task 2: 创建 HTML 主页面结构

**Files:**
- Create: `index.html`

**Interfaces:**
- Produces: 10个 section 的语义化 HTML 结构，CSS 类名和 ID 供后续样式/JS 引用

- [ ] **Step 1: 编写完整 HTML 结构**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>廖泰扬 - 个人简历 | 自动化/嵌入式开发</title>
    <meta name="description" content="廖泰扬，桂林理工大学自动化专业27届应届毕业生，嵌入式开发方向，南宁求职">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <!-- 1. 导航栏 -->
    <nav id="navbar">
        <div class="nav-container">
            <a href="#hero" class="nav-logo">廖泰扬</a>
            <div class="nav-links">
                <a href="#about">关于我</a>
                <a href="#skills">技能</a>
                <a href="#internship">实习</a>
                <a href="#projects">项目</a>
                <a href="#awards">获奖</a>
                <a href="#certificates">证书</a>
                <a href="#campus">校园</a>
            </div>
            <a href="简历.pdf" class="btn-resume" download>📄 简历下载</a>
        </div>
    </nav>

    <!-- 2. Hero 头部 -->
    <header id="hero">
        <div class="hero-overlay"></div>
        <div class="hero-content">
            <div class="hero-avatar">
                <img src="images/avatar.jpg" alt="廖泰扬">
            </div>
            <h1>廖泰扬</h1>
            <p class="hero-subtitle">自动化/嵌入式开发 · 南宁</p>
            <div class="hero-tags">
                <span>27届应届毕业生</span>
                <span>低压高级电工（三级）</span>
            </div>
            <div class="hero-contact">
                <span>📧 19807808712@163.com</span>
                <span>📱 19807808712</span>
            </div>
        </div>
    </header>

    <!-- 3. 关于我 -->
    <section id="about" class="section">
        <div class="container">
            <h2 class="section-title">关于我</h2>
            <div class="about-grid">
                <div class="about-card">
                    <h3>基本信息</h3>
                    <ul>
                        <li><strong>姓名：</strong>廖泰扬</li>
                        <li><strong>年龄：</strong>21岁</li>
                        <li><strong>学校：</strong>桂林理工大学</li>
                        <li><strong>专业：</strong>自动化</li>
                        <li><strong>毕业时间：</strong>2027年</li>
                        <li><strong>求职地点：</strong>南宁</li>
                        <li><strong>求职方向：</strong>嵌入式软件开发 / 自动化工程师</li>
                    </ul>
                </div>
                <div class="about-card">
                    <h3>联系方式</h3>
                    <ul>
                        <li>📧 19807808712@163.com</li>
                        <li>📱 19807808712</li>
                    </ul>
                </div>
                <div class="about-card">
                    <h3>个人链接</h3>
                    <ul>
                        <li>🔗 CSDN</li>
                        <li>🔗 GitHub</li>
                        <li>🔗 Gitee</li>
                        <li>🎵 个人抖音号</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- 4. 专业技能 -->
    <section id="skills" class="section section-alt">
        <div class="container">
            <h2 class="section-title">专业技能</h2>
            <div class="skills-grid">
                <div class="skill-card">
                    <h3>🔌 嵌入式MCU平台</h3>
                    <p>STM32（HAL库标准库）、STM8、GD32、AT32、C51、ESP32</p>
                </div>
                <div class="skill-card">
                    <h3>💻 编程语言</h3>
                    <p>C/C++（主力）、Python，熟悉嵌入式裸机开发与RTOS移植</p>
                </div>
                <div class="skill-card">
                    <h3>📟 PCB设计</h3>
                    <p>立创EDA、Altium Designer（AD），独立完成DCDC降压电路、0402/BGA芯片布局布线</p>
                </div>
                <div class="skill-card">
                    <h3>⚙️ 实时操作系统</h3>
                    <p>FreeRTOS：任务调度、队列同步、信号量互斥、消息队列，熟悉嵌入式多任务开发</p>
                </div>
                <div class="skill-card">
                    <h3>🔗 通信协议</h3>
                    <p>GPIO、USART、I2C、SPI、CAN、Modbus，熟悉常用外设总线与工业通信协议</p>
                </div>
                <div class="skill-card">
                    <h3>🤖 AI辅助开发</h3>
                    <p>熟练使用 AI 工具（VS Code AI 插件等）辅助嵌入式代码生成、调试与性能优化</p>
                </div>
            </div>
        </div>
    </section>

    <!-- 5. 实习经历 -->
    <section id="internship" class="section">
        <div class="container">
            <h2 class="section-title">实习经历</h2>
            <div class="timeline">
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <h3>嵌入式软件开发实习生</h3>
                        <p class="timeline-org">杭州科沃电子有限公司</p>
                        <ul>
                            <li>负责十轴电子罗盘（加速度计+陀螺仪+磁力计融合）的底层驱动开发，基于I2C/SPI通信协议完成传感器数据采集与校准</li>
                            <li>开发上位机数据可视化软件（Python/Qt），实现传感器姿态数据的实时波形显示、3D姿态模拟与数据记录回放</li>
                            <li>参与传感器融合算法（Mahony/Madgwick AHRS）的调优与测试，提升动态环境下的姿态解算精度</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 6. 项目经历 -->
    <section id="projects" class="section section-alt">
        <div class="container">
            <h2 class="section-title">项目经历</h2>
            <div class="projects-grid">
                <div class="project-card">
                    <h3>高精度压力采集与云端监测系统</h3>
                    <p class="project-tech">GD32F103 · HX711 · 4G(SIM800L) · MQTT · 微信小程序</p>
                    <ul>
                        <li>基于GD32F103主控，驱动HX711高精度ADC实现0.1g分辨率压力采集</li>
                        <li>通过SIM800L 4G模块上传数据至云平台，支持远程实时监测与历史数据查询</li>
                        <li>开发微信小程序扫码绑定设备，实现移动端数据可视化与超标报警</li>
                        <li>设计DCDC稳压供电电路，完成原理图设计与PCB布局布线</li>
                    </ul>
                </div>
                <div class="project-card">
                    <h3>英文单词学习显示系统</h3>
                    <p class="project-tech">MCU · LCD显示 · 存储管理</p>
                    <ul>
                        <li>基于嵌入式MCU开发，支持5英寸英文单词显示与学习</li>
                        <li>实现单词库存储、轮播显示、学习进度记录等功能</li>
                        <li>低功耗设计，支持电池供电长时间运行</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- 7. 竞赛获奖 -->
    <section id="awards" class="section section-gradient">
        <div class="container">
            <h2 class="section-title">竞赛获奖</h2>
            <div class="awards-grid">
                <div class="award-card">
                    <img src="images/睿抗传统文化数字表达国三.jpg" alt="睿抗传统文化数字表达国三">
                    <h4>睿抗(RAICOM)传统文化数字表达</h4>
                    <span class="award-level level-national">全国三等奖</span>
                </div>
                <div class="award-card">
                    <img src="images/睿抗传统文化数字表达省二.jpg" alt="睿抗传统文化数字表达省二">
                    <h4>睿抗(RAICOM)传统文化数字表达</h4>
                    <span class="award-level level-province">广东省二等奖</span>
                </div>
                <div class="award-card">
                    <img src="images/睿抗编程省三.jpg" alt="睿抗编程省三">
                    <h4>睿抗(RAICOM)编程技能赛</h4>
                    <span class="award-level level-province">广东省三等奖</span>
                </div>
                <div class="award-card">
                    <img src="images/蓝桥杯国优.jpg" alt="蓝桥杯国优">
                    <h4>蓝桥杯全国软件和信息技术专业人才大赛</h4>
                    <span class="award-level level-national">全国优秀奖</span>
                </div>
                <div class="award-card">
                    <img src="images/蓝桥杯省一.jpg" alt="蓝桥杯省一">
                    <h4>蓝桥杯全国软件和信息技术专业人才大赛</h4>
                    <span class="award-level level-province">广东省一等奖</span>
                </div>
                <div class="award-card">
                    <img src="images/文化创意省三.png" alt="文化创意省三">
                    <h4>文化创意设计大赛</h4>
                    <span class="award-level level-province">广东省三等奖</span>
                </div>
                <div class="award-card">
                    <img src="images/微电影优秀奖.jpg" alt="微电影优秀奖">
                    <h4>微电影大赛</h4>
                    <span class="award-level level-excellence">优秀奖</span>
                </div>
                <div class="award-card">
                    <img src="images/心理比赛光影宿舍优秀奖.jpg" alt="心理比赛优秀奖">
                    <h4>心理比赛"光影宿舍"</h4>
                    <span class="award-level level-excellence">优秀奖</span>
                </div>
            </div>
            <!-- 比赛合照区域 -->
            <div class="awards-photos">
                <h3>比赛风采</h3>
                <div class="photos-grid">
                    <img src="images/CSDN.jpg" alt="比赛合照">
                    <img src="images/个人抖音号.jpg" alt="活动照片">
                </div>
            </div>
        </div>
    </section>

    <!-- 8. 证书资质 -->
    <section id="certificates" class="section">
        <div class="container">
            <h2 class="section-title">证书资质</h2>
            <div class="certs-grid">
                <div class="cert-card" data-src="images/低压高级电工证.jpg">
                    <h4>低压高级电工证（三级）</h4>
                    <span>职业技能等级证书</span>
                </div>
                <div class="cert-card" data-src="images/英语四级.pdf">
                    <h4>CET-4 大学英语四级</h4>
                    <span>语言能力</span>
                </div>
                <div class="cert-card" data-src="images/普通话二乙.jpg">
                    <h4>普通话二级乙等</h4>
                    <span>语言能力</span>
                </div>
                <div class="cert-card" data-src="images/机动车驾驶证.jpg">
                    <h4>机动车驾驶证</h4>
                    <span>驾驶资质</span>
                </div>
                <div class="cert-card" data-src="images/先进个人.jpg">
                    <h4>先进个人</h4>
                    <span>校级荣誉</span>
                </div>
            </div>
        </div>
    </section>

    <!-- 9. 校园经历 -->
    <section id="campus" class="section section-alt">
        <div class="container">
            <h2 class="section-title">校园经历</h2>
            <div class="campus-grid">
                <div class="campus-card">
                    <img src="images/跑步协会外联部部长.jpg" alt="跑步协会外联部部长">
                    <h4>跑步协会外联部部长</h4>
                    <p>负责协会对外联络与活动组织</p>
                </div>
                <div class="campus-card">
                    <img src="images/半程马拉松.jpg" alt="半程马拉松">
                    <h4>半程马拉松完赛</h4>
                    <p>挑战自我，坚持完赛</p>
                </div>
                <div class="campus-card">
                    <img src="images/2022-2023年二等奖学金.jpg" alt="2022-2023年二等奖学金">
                    <h4>2022-2023 学年二等奖学金</h4>
                </div>
                <div class="campus-card">
                    <img src="images/2024-2025年三等奖学金.jpg" alt="2024-2025年三等奖学金">
                    <h4>2024-2025 学年三等奖学金</h4>
                </div>
            </div>
        </div>
    </section>

    <!-- 10. 页脚 -->
    <footer id="footer">
        <div class="container">
            <div class="footer-content">
                <p>📧 19807808712@163.com | 📱 19807808712</p>
                <p>📍 南宁 · 自动化/嵌入式开发</p>
                <a href="简历.pdf" class="btn-resume" download>📄 下载简历 PDF</a>
                <p class="footer-copy">© 2026 廖泰扬</p>
            </div>
        </div>
    </footer>

    <!-- Lightbox -->
    <div id="lightbox" class="lightbox">
        <span class="lightbox-close">&times;</span>
        <img class="lightbox-img" src="" alt="证书预览">
    </div>

    <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 2: 确认 HTML 文件语法正确**

用浏览器打开 `index.html` 确认无结构错误。

---

### Task 3: 编写 CSS 样式

**Files:**
- Create: `css/style.css`

**Interfaces:**
- Consumes: HTML 中的 class 名和 id（来自 Task 2）
- Produces: 完整视觉样式，包含 CSS 变量、布局、卡片、动画、响应式

- [ ] **Step 1: 编写 CSS 变量与全局重置**

```css
/* ===== CSS Variables ===== */
:root {
    --primary: #1a365d;
    --primary-light: #2b6cb0;
    --accent: #3182ce;
    --accent-light: #63b3ed;
    --bg: #ffffff;
    --bg-alt: #f7fafc;
    --bg-gradient-start: #f7fafc;
    --bg-gradient-end: #ebf4ff;
    --text: #2d3748;
    --text-light: #718096;
    --text-white: #ffffff;
    --shadow: 0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06);
    --shadow-hover: 0 10px 25px rgba(0,0,0,0.1);
    --radius: 12px;
    --transition: 0.3s ease;
    --max-width: 1100px;
}

/* ===== Reset ===== */
*, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 16px;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", "Helvetica Neue", sans-serif;
    color: var(--text);
    line-height: 1.7;
    background: var(--bg);
}

a { text-decoration: none; color: inherit; }
ul { list-style: none; }
img { max-width: 100%; display: block; }
```

- [ ] **Step 2: 编写导航栏样式**

```css
/* ===== Navbar ===== */
#navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    padding: 16px 0;
    transition: all var(--transition);
    background: transparent;
}

#navbar.scrolled {
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(10px);
    box-shadow: var(--shadow);
    padding: 10px 0;
}

.nav-container {
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.nav-logo {
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--text-white);
    transition: color var(--transition);
}

#navbar.scrolled .nav-logo { color: var(--primary); }

.nav-links { display: flex; gap: 24px; }

.nav-links a {
    font-size: 0.9rem;
    color: var(--text-white);
    opacity: 0.85;
    transition: all var(--transition);
    position: relative;
}

#navbar.scrolled .nav-links a { color: var(--text); }

.nav-links a:hover,
.nav-links a.active { opacity: 1; }

.nav-links a::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--accent);
    transition: width var(--transition);
}

.nav-links a:hover::after,
.nav-links a.active::after { width: 100%; }

.btn-resume {
    display: inline-block;
    padding: 8px 20px;
    background: var(--accent);
    color: #fff;
    border-radius: 6px;
    font-size: 0.9rem;
    font-weight: 500;
    transition: background var(--transition);
}

.btn-resume:hover { background: var(--primary-light); }

/* Mobile nav */
.nav-toggle { display: none; flex-direction: column; gap: 5px; cursor: pointer; }
.nav-toggle span { width: 25px; height: 2px; background: #fff; transition: all var(--transition); }
#navbar.scrolled .nav-toggle span { background: var(--primary); }

@media (max-width: 768px) {
    .nav-links { display: none; }
    .nav-toggle { display: flex; }
    .nav-links.open {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: #fff;
        padding: 20px;
        box-shadow: var(--shadow);
        gap: 16px;
    }
    .nav-links.open a { color: var(--text); }
}
```

- [ ] **Step 3: 编写 Hero 头部样式**

```css
/* ===== Hero ===== */
#hero {
    height: 100vh;
    min-height: 600px;
    background: linear-gradient(135deg, #1a365d 0%, #2b6cb0 50%, #3182ce 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    color: var(--text-white);
    position: relative;
    overflow: hidden;
}

#hero::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: rgba(255,255,255,0.03);
    border-radius: 50%;
    top: -200px;
    right: -100px;
}

#hero::after {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    background: rgba(255,255,255,0.03);
    border-radius: 50%;
    bottom: -100px;
    left: -50px;
}

.hero-content { position: relative; z-index: 1; }

.hero-avatar {
    width: 140px;
    height: 140px;
    border-radius: 50%;
    border: 4px solid rgba(255,255,255,0.3);
    overflow: hidden;
    margin: 0 auto 24px;
}

.hero-avatar img { width: 100%; height: 100%; object-fit: cover; }

#hero h1 {
    font-size: 3rem;
    font-weight: 800;
    margin-bottom: 8px;
    letter-spacing: 4px;
}

.hero-subtitle {
    font-size: 1.2rem;
    opacity: 0.9;
    margin-bottom: 20px;
}

.hero-tags { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-bottom: 24px; }

.hero-tags span {
    padding: 6px 16px;
    border: 1px solid rgba(255,255,255,0.3);
    border-radius: 20px;
    font-size: 0.9rem;
}

.hero-contact { display: flex; gap: 20px; justify-content: center; flex-wrap: wrap; font-size: 0.95rem; opacity: 0.85; }

@media (max-width: 768px) {
    #hero h1 { font-size: 2.2rem; }
    .hero-avatar { width: 110px; height: 110px; }
}
```

- [ ] **Step 4: 编写通用板块样式**

```css
/* ===== Sections ===== */
.section { padding: 80px 0; }

.section-alt { background: var(--bg-alt); }

.section-gradient {
    background: linear-gradient(135deg, #f0f4ff 0%, #e8f0fe 50%, #f7fafc 100%);
}

.container { max-width: var(--max-width); margin: 0 auto; padding: 0 24px; }

.section-title {
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary);
    text-align: center;
    margin-bottom: 48px;
    position: relative;
}

.section-title::after {
    content: '';
    display: block;
    width: 50px;
    height: 3px;
    background: var(--accent);
    margin: 12px auto 0;
    border-radius: 2px;
}
```

- [ ] **Step 5: 编写关于我板块样式**

```css
/* ===== About ===== */
.about-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
}

.about-card {
    background: #fff;
    padding: 28px;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
}

.about-card h3 {
    font-size: 1.1rem;
    color: var(--primary);
    margin-bottom: 16px;
    padding-bottom: 8px;
    border-bottom: 2px solid var(--bg-alt);
}

.about-card li {
    padding: 6px 0;
    font-size: 0.95rem;
    color: var(--text);
}
```

- [ ] **Step 6: 编写技能卡片样式**

```css
/* ===== Skills ===== */
.skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
}

.skill-card {
    background: #fff;
    padding: 28px;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    border-left: 4px solid var(--accent);
    transition: all var(--transition);
}

.skill-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-hover);
}

.skill-card h3 {
    font-size: 1.05rem;
    color: var(--primary);
    margin-bottom: 10px;
}

.skill-card p {
    font-size: 0.9rem;
    color: var(--text-light);
    line-height: 1.6;
}
```

- [ ] **Step 7: 编写实习/项目时间线样式**

```css
/* ===== Timeline (实习) ===== */
.timeline {
    position: relative;
    padding-left: 32px;
}

.timeline::before {
    content: '';
    position: absolute;
    left: 8px;
    top: 0;
    bottom: 0;
    width: 3px;
    background: var(--accent-light);
    border-radius: 2px;
}

.timeline-item {
    position: relative;
    margin-bottom: 32px;
}

.timeline-dot {
    position: absolute;
    left: -28px;
    top: 6px;
    width: 19px;
    height: 19px;
    background: var(--accent);
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 0 0 2px var(--accent);
}

.timeline-content {
    background: #fff;
    padding: 28px;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
}

.timeline-content h3 {
    font-size: 1.2rem;
    color: var(--primary);
}

.timeline-org {
    color: var(--accent);
    font-weight: 500;
    margin: 4px 0 12px;
}

.timeline-content li {
    font-size: 0.93rem;
    color: var(--text);
    margin-bottom: 8px;
    padding-left: 16px;
    position: relative;
}

.timeline-content li::before {
    content: '•';
    position: absolute;
    left: 0;
    color: var(--accent);
}

/* ===== Projects ===== */
.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 24px;
}

.project-card {
    background: #fff;
    padding: 28px;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    transition: all var(--transition);
}

.project-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-hover);
}

.project-card h3 {
    font-size: 1.1rem;
    color: var(--primary);
    margin-bottom: 8px;
}

.project-tech {
    font-size: 0.85rem;
    color: var(--accent);
    margin-bottom: 14px;
    font-weight: 500;
}

.project-card li {
    font-size: 0.9rem;
    color: var(--text);
    margin-bottom: 6px;
    padding-left: 14px;
    position: relative;
}

.project-card li::before {
    content: '▸';
    position: absolute;
    left: 0;
    color: var(--accent);
    font-size: 0.8rem;
}

@media (max-width: 480px) {
    .projects-grid { grid-template-columns: 1fr; }
}
```

- [ ] **Step 8: 编写竞赛获奖与证书样式**

```css
/* ===== Awards ===== */
.awards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 20px;
}

.award-card {
    background: #fff;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    overflow: hidden;
    transition: all var(--transition);
    cursor: pointer;
}

.award-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-hover);
}

.award-card img {
    width: 100%;
    height: 180px;
    object-fit: cover;
}

.award-card h4 {
    font-size: 0.95rem;
    padding: 12px 16px 4px;
    color: var(--text);
}

.award-level {
    display: inline-block;
    margin: 0 16px 16px;
    padding: 3px 10px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
}

.level-national { background: #fed7d7; color: #c53030; }
.level-province { background: #c6f6d5; color: #276749; }
.level-excellence { background: #e9d8fd; color: #6b46c1; }

/* 比赛合照 */
.awards-photos { margin-top: 48px; text-align: center; }

.awards-photos h3 {
    font-size: 1.3rem;
    color: var(--primary);
    margin-bottom: 24px;
}

.photos-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
}

.photos-grid img {
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    width: 100%;
    height: 220px;
    object-fit: cover;
}

/* ===== Certificates ===== */
.certs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
}

.cert-card {
    background: #fff;
    border: 2px solid var(--bg-alt);
    border-radius: var(--radius);
    padding: 28px 20px;
    text-align: center;
    cursor: pointer;
    transition: all var(--transition);
}

.cert-card:hover {
    border-color: var(--accent);
    box-shadow: var(--shadow);
    transform: translateY(-2px);
}

.cert-card h4 { font-size: 1rem; color: var(--primary); margin-bottom: 6px; }
.cert-card span { font-size: 0.85rem; color: var(--text-light); }
```

- [ ] **Step 9: 编写校园经历、页脚和 Lightbox 样式**

```css
/* ===== Campus ===== */
.campus-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 20px;
}

.campus-card {
    background: #fff;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    overflow: hidden;
    transition: all var(--transition);
}

.campus-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-hover); }

.campus-card img {
    width: 100%;
    height: 180px;
    object-fit: cover;
}

.campus-card h4 { font-size: 1rem; padding: 16px 16px 4px; color: var(--primary); }
.campus-card p { font-size: 0.85rem; padding: 0 16px 16px; color: var(--text-light); }

/* ===== Footer ===== */
#footer {
    background: var(--primary);
    color: var(--text-white);
    padding: 48px 0;
    text-align: center;
}

.footer-content p { margin-bottom: 8px; font-size: 0.95rem; opacity: 0.85; }
.footer-content .btn-resume { margin: 16px 0; }
.footer-copy { font-size: 0.8rem; opacity: 0.5; margin-top: 16px; }

/* ===== Lightbox ===== */
.lightbox {
    display: none;
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    z-index: 9999;
    background: rgba(0,0,0,0.9);
    align-items: center;
    justify-content: center;
}

.lightbox.show { display: flex; }

.lightbox-img {
    max-width: 90vw;
    max-height: 90vh;
    border-radius: 8px;
}

.lightbox-close {
    position: absolute;
    top: 24px;
    right: 32px;
    font-size: 2.5rem;
    color: #fff;
    cursor: pointer;
    opacity: 0.7;
    transition: opacity 0.2s;
}

.lightbox-close:hover { opacity: 1; }

/* ===== Scroll Animation ===== */
.reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
}

.reveal.visible {
    opacity: 1;
    transform: translateY(0);
}
```

---

### Task 4: 编写 JavaScript 交互

**Files:**
- Create: `js/main.js`

**Interfaces:**
- Consumes: HTML 中的 class/id 和 CSS 动画类（来自 Task 2/3）
- Produces: 导航滚动效果、lightbox、滚动动画

- [ ] **Step 1: 编写导航栏滚动效果与移动端菜单**

```javascript
/* ===== Navbar Scroll Effect ===== */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section, header');

// Scroll: navbar background
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Highlight current section
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Mobile nav toggle
const navToggle = document.createElement('div');
navToggle.className = 'nav-toggle';
navToggle.innerHTML = '<span></span><span></span><span></span>';
const navLinksContainer = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
    navLinksContainer.classList.toggle('open');
});

const navContainer = document.querySelector('.nav-container');
navContainer.appendChild(navToggle);
```

- [ ] **Step 2: 编写 Lightbox 功能**

```javascript
/* ===== Lightbox ===== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

// Open lightbox on certificate card click
document.querySelectorAll('.cert-card[data-src]').forEach(card => {
    card.addEventListener('click', () => {
        lightboxImg.src = card.dataset.src;
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
});

// Open lightbox on award card image click
document.querySelectorAll('.award-card img').forEach(img => {
    img.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxImg.src = img.src;
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
});

// Close lightbox
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});

function closeLightbox() {
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
}
```

- [ ] **Step 3: 编写滚动渐显动画**

```javascript
/* ===== Scroll Reveal Animation ===== */
const revealElements = document.querySelectorAll(
    '.skill-card, .project-card, .award-card, .cert-card, .campus-card, .about-card, .timeline-item'
);

revealElements.forEach(el => {
    el.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));
```

---

### Task 5: 最终检查与素材补充

**Description:** 确认所有素材引用正确，补充缺失文件，整体测试

- [ ] **Step 1: 确认 images/ 下所有引用文件存在**

```bash
cd "D:/claudecode_work/个人简介网站"
# 检查 HTML 中引用的图片是否都有
for img in $(grep -oP 'images/[^"]+' index.html | sort -u); do
    [ -f "$img" ] && echo "✓ $img" || echo "✗ MISSING: $img"
done
```

- [ ] **Step 2: 处理头像占位**

若 `images/avatar.jpg` 不存在，从简历中提取或使用默认占位图。

- [ ] **Step 3: 添加缺失文件：低压高级电工证**

用户提到有低压高级电工证三级，确认对应图片是否存在，如无则预留空位。

- [ ] **Step 4: 浏览器测试**

打开 `index.html`，验证：
- 所有板块正确渲染
- 导航锚点跳转正常
- Lightbox 点击放大正常
- 响应式布局（缩放到 375px/768px/1024px 均正常）
- 简历下载按钮工作
