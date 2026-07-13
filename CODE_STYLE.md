我来帮你整理这个项目的代码风格和前端主题样式风格。首先让我探索项目结构，了解代码组织方式和样式规范。


        
            
toolName: view_folder
            
status: success
          
d:\CloudFlare\CloudFlare_Status
          

        
            
toolName: view_files
            
status: success
          
            
filePath: d:\CloudFlare\CloudFlare_Status\CODE_STYLE.md
          
现在让我深入查看项目的实际代码，特别是前端组件和样式文件，以获取主题样式风格的详细信息。



        
            
toolName: view_files
            
status: success
          
            
filePath: d:\CloudFlare\CloudFlare_Status\page\App.vue
          

        
            
toolName: view_files
            
status: success
          
            
filePath: d:\CloudFlare\CloudFlare_Status\page\view\Home.vue
          

        
            
toolName: view_files
            
status: success
          
            
filePath: d:\CloudFlare\CloudFlare_Status\page\view\Admin.vue
          

        
            
toolName: view_files
            
status: success
          
            
filePath: d:\CloudFlare\CloudFlare_Status\page\components\Dialog.vue
          

        
            
toolName: view_files
            
status: success
          
            
filePath: d:\CloudFlare\CloudFlare_Status\page\components\Header.vue
          

        
            
toolName: view_files
            
status: success
          
            
filePath: d:\CloudFlare\CloudFlare_Status\page\assets\css\message.css
          
让我继续查看剩余的组件和工具文件，以获取完整的样式风格信息。




        
            
toolName: view_files
            
status: success
          
            
filePath: d:\CloudFlare\CloudFlare_Status\page\components\Dialog_WebSiteDetail.vue
          

        
            
toolName: view_files
            
status: success
          
            
filePath: d:\CloudFlare\CloudFlare_Status\page\use\message.js
          

        
            
toolName: view_files
            
status: success
          
            
filePath: d:\CloudFlare\CloudFlare_Status\package.json
          
现在我已经收集了足够的信息，让我为你整理出这个项目的完整代码风格和前端主题样式风格。

---

## 一、代码风格规范

### 1. JavaScript 代码风格

| 类型 | 风格 | 示例 |
|------|------|------|
| 变量/函数 | **camelCase** | `userName`, `queryData()` |
| 常量 | **SCREAMING_SNAKE_CASE** | `SALT_PASSWORD`, `MAX_LOGIN_ATTEMPTS` |
| 类 | **PascalCase** | `ConfigCache`, `VpsBatchProcessor` |
| 文件/目录 | **kebab-case** | `response.js`, `batch-processor.js` |

**代码结构规则：**
- 使用 `const` 声明常量，`let` 声明变量（避免使用 `var`）
- 函数使用箭头函数或普通函数，优先使用 `async/await`
- 代码块使用大括号包裹，即使只有一行
- 语句结尾必须加分号

```javascript
const result = await fetchData()
if (!result) {
    return Send_Error('数据获取失败')
}

const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleString()
}
```

### 2. Vue 3 代码风格

**组件结构：**
```vue
<template>
    <div class="component_name">
        <!-- HTML 结构 -->
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const data = ref([])

onMounted(() => {
    queryData()
})

async function queryData() {
    // 数据请求逻辑
}
</script>

<style scoped>
/* 样式 */
</style>
```

**模板规范：**
- 使用 `kebab-case` 命名组件标签：`<dialog-web-site-detail />`
- 使用 `v-for` 时必须添加 `:key`
- 指令缩写：`@click`、`:class`

### 3. CSS 代码风格

**命名规范：必须使用下划线命名法（snake_case）**
```css
.home_box { ... }
.server_name { ... }
.card_header { ... }
```

**CSS 属性顺序（按逻辑排列）：**
1. 布局定位：`display`, `position`, `flex`, `grid`
2. 盒模型：`width`, `height`, `margin`, `padding`, `border`
3. 背景：`background`, `background-color`
4. 文字：`color`, `font-size`, `font-weight`, `line-height`
5. 其他：`border-radius`, `box-shadow`, `transition`, `animation`

---

## 二、前端主题样式风格

### 1. 颜色体系

#### 基础色
| 用途 | 颜色值 | 说明 |
|------|--------|------|
| 页面背景 | `#eee` | 浅灰色背景 |
| 卡片背景 | `#f9f9f9` | 白色偏灰卡片 |
| 卡片头部 | `#f8f9fa` | 略浅于卡片背景 |
| 主文本 | `#333` | 深色文字 |
| 辅助文本 | `#999` | 灰色说明文字 |
| 表格表头 | `#25262bb8` | 深色半透明 |
| 边框线 | `#ececec`, `#eee` | 浅色分割线 |

#### 状态主题色
| 状态 | 颜色值 | 用途 |
|------|--------|------|
| **success（成功/在线）** | `#05cfa4` | 绿色状态 |
| **warning（警告/超时）** | `#f59e0b` | 橙色状态 |
| **help（帮助/待检测）** | `#a855f7` | 紫色状态 |
| **danger（危险/离线）** | `#ef4444` | 红色状态 |

**使用方式：** 通过 CSS 变量 `--color` 定义
```css
.status {
    background-color: var(--color);
}
.success { --color: #05cfa4; }
.danger { --color: #ef4444; }
```

### 2. 布局体系

#### 页面布局
- **最大宽度**：`1000px`，居中显示
- **响应式断点**：
  - `1040px`：页面内边距调整
  - `860px`：PC 端/移动端布局切换

#### 卡片布局
- **内边距**：`16px`
- **卡片间距**：`16px`（`.home_box+.home_box { margin-top: 16px; }`）

#### 移动端网格
- **2列网格**：`grid-template-columns: repeat(2, 1fr); gap: 12px;`

### 3. 圆角体系

| 元素 | 圆角值 |
|------|--------|
| 大卡片/对话框 | `28px` |
| 小卡片/信息区域 | `10px` |
| 状态标签 | `7px` |
| 消息提示框 | `21px` |
| 按钮 | `6px`（默认）/ `50px`（对话框按钮） |
| 历史记录柱状条 | `10px` |
| 关闭按钮图标 | `16px` |

### 4. 阴影体系

| 元素 | 阴影样式 |
|------|----------|
| 按钮点击 | `0 2px 4px #0000001a` |
| 消息提示框 | 多层阴影：`0 0 0 2px rgba(234, 237, 243, 0.53), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 9px 28px 8px rgba(0, 0, 0, 0.05)` |

### 5. 按钮样式

#### 默认按钮
```css
button {
    height: 36px;
    padding: 0 20px;
    border: 2px solid transparent;
    border-radius: 6px;
    background: rgba(0, 0, 0, 0.05);
    color: #25262b;
    transition: all 0.1s;
}
button:hover { background: rgba(0, 0, 0, 0.1); }
button:active { background: rgba(0, 0, 0, 0.15); }
```

#### 图标按钮（Header）
- `width: 36px`，无内边距，透明背景

#### 对话框按钮
- 圆角 `50px`，透明背景，通过 `--c` 变量定义文字颜色

### 6. 状态标签样式
```css
.status {
    background-color: var(--color);
    color: white;
    padding: 0px 12px;
    line-height: 24px;
    border-radius: 7px;
    font-size: 12px;
}
```

### 7. 字体体系

#### 字体栈
```css
font-family: "Microsoft YaHei", -apple-system, "BlinkMacSystemFont",
    "Segoe UI", roboto, "Helvetica Neue", arial, sans-serif;
```

#### 字号层级
| 元素 | 字号 | 粗细 |
|------|------|------|
| 页面标题 | `18px` | 600 |
| 卡片标题/服务器名称 | `16px` | 600 |
| 正文内容 | `14px` | 常规/500 |
| 标签/说明文字 | `12px` | 常规 |
| 按钮文字 | `14px` | 常规 |

### 8. 动画效果

#### 对话框动画
- **打开**：`scale(0) → scale(1)`，`opacity: 0 → 1`，`transition: all 0.5s cubic-bezier(0.69, -0.08, 0.23, 1.02)`
- **关闭**：`scale(1) → scale(0)`，`opacity: 1 → 0`

#### 消息提示动画
- **下滑进入**：`message_down` 动画（0.2s）
- **上滑消失**：`message_up` 动画（0.21s）

#### 悬停效果
- 表格行 hover：背景色 `rgba(0, 0, 0, 0.062745098)`，过渡 `0.2s`
- 按钮 hover：背景加深，过渡 `0.1s`

### 9. 表格样式（PC 端）

- 使用 Flex 布局模拟表格
- **表头**：`min-height: 30px`，底部边框 `1px solid #ececec`
- **单元格**：`flex: 1`，`min-height: 40px`，`line-height: 40px`
- **行圆角**：`border-radius: 10px`

### 10. 滚动条样式
```css
::-webkit-scrollbar { width: 4px; height: 0; }
::-webkit-scrollbar-thumb { width: 4px; background-color: #8b8b8b; }
::-webkit-scrollbar-track-piece { margin: 10px 0; }
```

---

## 三、项目结构

```
project/
├── worker/           # Cloudflare Worker 后端
│   ├── api/          # API 路由
│   ├── utils/        # 工具函数
│   ├── database/     # 数据库操作
│   └── services/     # 服务层
├── page/             # Vue 前端
│   ├── components/   # 组件
│   ├── assets/       # 静态资源（css、icon、message_icon）
│   ├── use/          # 组合式函数（use 目录）
│   ├── router/       # 路由配置
│   ├── store/        # Pinia 状态管理
│   └── view/         # 页面视图
└── public/           # 公共静态资源
```

---

## 四、风格总结

| 维度 | 规范 |
|------|------|
| JS 命名 | camelCase（变量/函数），SCREAMING_SNAKE_CASE（常量） |
| CSS 命名 | snake_case（下划线） |
| 文件命名 | kebab-case（短横线） |
| Vue 语法 | Composition API (`<script setup>`) |
| 主色调 | 绿色 `#05cfa4`，红色 `#ef4444`，橙色 `#f59e0b`，紫色 `#a855f7` |
| 背景色 | `#eee`（页面），`#f9f9f9`（卡片） |
| 圆角风格 | 大圆角（卡片 `28px`，按钮 `6px`） |
| 布局方式 | Flex + Grid，响应式设计（PC/移动端切换） |
| 交互反馈 | hover 背景变化、点击阴影、缩放动画 |

你可以以此为依据，创建风格类似的其他项目。这套设计风格的核心特点是：**简洁现代、大圆角卡片、柔和的状态色彩、清晰的信息层级、流畅的过渡动画**。