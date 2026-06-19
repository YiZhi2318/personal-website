# 个人简介网站 v2 — 重新设计 Spec

**日期:** 2026-06-19
**方案:** C 学院+现代混合
**目标:** 把现有个人简介网站从「标准卡片网格」升级为「现代科技风学院官网」

---

## 1. 决策清单

| 维度 | 决定 |
|---|---|
| 风格 | 现代科技风学院官网 |
| 配色 | 深蓝 #1a365d + 青色 #0ea5e9 渐变 |
| 结构 | 单页 7 板块,锚点导航 |
| Hero 切片 | 3×3 Grid Slice 9 块独立淡入 |
| Hero 布局 | 全屏切片图 + 居中文字覆盖层 |
| 板块数 | 7(从 10 精简) |
| 获奖 | Timeline 倒序(学院新闻列表式) |
| 字体 | 思源黑体(中) + Inter(英/数) |
| section 切换 | 渐变 + 浅带 |

---

## 2. 7 板块信息架构

1. **Navbar** — 固定顶,滚动后白底,7 链接 + 简历下载
2. **Hero** — 100vh Grid Slice 8 张合照轮播 + 居中姓名/求职/联系方式
3. **个人概况** — 头像 + 基本信息 + 联系方式 + 个人链接
4. **专业技能** — 6 张技能卡片
5. **实习 & 项目** — 左实习 timeline + 右项目卡片网格
6. **竞赛获奖** — Timeline 倒序,可点开证书大图
7. **证书 & 校园** — 证书卡片 + 校园经历 grid
8. **Footer** — 联系方式 + 简历下载 + 版权

---

## 3. 视觉系统

```css
--primary:       #1a365d  /* 深蓝,标题 */
--primary-soft:  #2b4a7f  /* 副标题 */
--accent:        #0ea5e9  /* 青色,强调 */
--accent-dark:   #0284c7
--accent-soft:   #e0f2fe
--bg:            #ffffff
--bg-alt:        #f8fafc
--bg-gradient:   linear-gradient(135deg, #f0f9ff 0%, #f8fafc 50%, #ffffff 100%)
--text:          #1e293b
--text-light:    #64748b
--border:        #e2e8f0
--shadow:        0 4px 12px rgba(15,23,42,0.06)
--shadow-hover:  0 12px 32px rgba(15,23,42,0.10)
--radius:        16px
--radius-sm:     8px
```

字体:Noto Sans SC(中,400/500/700)+ Inter(英/数,400/500/600/700)
标题:36-48px / 700 / 行高 1.2
正文:16px / 400 / 行高 1.7

---

## 4. 关键组件

### Navbar
- 64px 高,固定顶,初始透明 + 白字 + 模糊背景
- 滚动 >50px:白底 + 阴影 + 文字深蓝
- Logo「廖泰扬」28px/700
- 7 锚点链接(当前 section 青色下划线高亮)
- 右侧「下载简历」青色填充按钮
- 移动端汉堡菜单(<768px)

### Hero(Grid Slice)
- 100vh,min 600px
- 8 张合照:`25年电子设计大赛合照` / `嘉立创参观合照` / `敬老院大合照` / `校园马拉松合照` / `桂林电赛合照` / `电信公司公益下乡活动合照` / `篮球赛合照图` / `蓝桥杯国赛合照`
- 每张切 3×3=9 块,CSS `background-image` + `background-size: 300% 300%`
- 入场:9 块 `opacity 0→1` + `scale 0.9→1`,错位 60ms
- 切换:旧 9 块 fade-out(300ms)→ 新 9 块错位 fade-in(540ms)
- 间隔 3.5s 自动切,支持手动/滑动
- 底部:横线进度条指示器(8 段)
- 居中文字:姓名 72px / 副标题 / 2 tag / 联系方式 / 下载按钮

### Timeline(实习 & 获奖)
- 左:3px 青色竖线
- 节点:14px 青色圆 + 4px 白边
- 每行:左列日期(120px 深蓝 14px 等宽字体)+ 右列内容卡
- 倒序:2025→2024→2023
- 等级 tag 配色:国=red/省=cyan/校=purple 浅底

### 通用卡片
- 白底 + 16px 圆角 + 柔和阴影
- hover:translateY(-4px) + 阴影加深(300ms)
- 标题:深蓝 18px + 青色 1px 左边线

### Lightbox
- 黑 90% 蒙层 + 居中图片(max 90vw×90vh)
- ✕ 关闭 + Esc 关闭
- dialog 元素 + ::backdrop

---

## 5. 数据流(JS 模块)

`main.js` IIFE 包裹,4 个模块:
1. **navbar** — 滚动监听 + section 高亮 + 汉堡
2. **hero-slice** — 切片生成 + 轮播 + 入场/切换动画
3. **timeline** — IntersectionObserver 激活节点
4. **lightbox** — 证书/获奖/校园图点开放大

**Grid Slice 算法**:
```js
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    const slice = document.createElement('div');
    slice.className = 'slice';
    slice.style.backgroundImage = `url(${img})`;
    slice.style.backgroundSize = '300% 300%';
    slice.style.backgroundPosition = `-${j*100}% -${i*100}%`;
    slice.style.transitionDelay = `${(i*3+j)*60}ms`;
    container.appendChild(slice);
  }
}
```

---

## 6. 动效

| 元素 | 动效 | 时长 |
|---|---|---|
| Navbar 滚动 | 透明→白底+阴影 | 300ms |
| Hero 切片入场 | scale+fade 错位 | 540ms |
| Hero 切换 | fade-out + fade-in 错位 | 840ms |
| 卡片 hover | translateY+阴影 | 300ms |
| Scroll reveal | fade+translateY | 600ms |
| Timeline 节点 | scale+fade | 400ms |
| 指示器 | 进度条 linear | 3500ms |
| Lightbox | fade+scale | 250ms |

`prefers-reduced-motion: reduce` → 所有时长压到 0.01s。

---

## 7. 响应式

| 断点 | 变化 |
|---|---|
| ≥1024px | 默认 7 板块,Hero 100vh |
| 768-1023px | grid 3→2 列,Hero 100vh |
| <768px | 汉堡,Hero 80vh,grid 1 列,字号 -10% |
| <480px | Hero 70vh,padding 收紧 |

---

## 8. 性能

- LCP <2.5s(首张合照切片)
- CLS <0.1(图片固定 16:9 占位)
- 总资源 <3MB
- 图片:hero ≤300KB,其他 ≤150KB,WebP,`loading="lazy"`
- 字体:Google Fonts 异步加载
- 关键 CSS 内联 `<head>`

---

## 9. 验收

1. Hero Grid Slice 入场动效流畅
2. 7 板块锚点平滑滚动 + nav 高亮
3. 获奖 timeline 倒序,点图放大
4. 移动端布局正常
5. `prefers-reduced-motion` 生效
6. Lighthouse 性能 ≥85

---

## 10. 内容文案(已从简历提取)

详见 `index.html` 实际渲染。文案来源:现有 index.html + 简历.pdf(通过现有提取)。
