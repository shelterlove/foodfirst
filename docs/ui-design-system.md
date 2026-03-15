# 饭为大 UI 设计系统

## 品牌方向

- 关键词：温暖、友好、食欲感、校园、本地社群、快速决策
- 视觉语气：像校园版的小红书 + 美团决策效率 + Reddit 式赞同 / 不赞同投票
- 交互原则：先让用户快速看到能吃什么，再用社区声音帮助缩小选择范围

## 设计令牌

### 颜色

- `sun`: `#FFC300`，主品牌黄，用于高亮、随机入口、重点提醒
- `orange`: `#FF8A00`，食欲橙，用于主按钮、激活态、强调交互
- `soy`: `#5A2D0C`，深棕，用于正文、标题、导航与深色面板
- `cream`: `#FFF6E5`，主背景色，营造暖和、轻松的底色
- `card`: `#FFFFFF`，卡片与输入面
- `divider`: `#F0E4D2`，分割线与弱边框
- `like`: `#FF6B00`，赞同投票
- `dislike`: `#B0B0B0`，不赞同投票

### 字体

- 标题：`font-display`，优先 Poppins 风格，落到圆角感更强的本地后备字体
- 正文：`font-sans`，优先 Inter 风格
- 尺寸：
  - `H1`: 28px
  - `H2`: 22px
  - `H3`: 18px
  - `Body`: 16px
  - `Caption`: 13px

### 圆角与阴影

- 页面大卡片：`32px`
- 普通卡片：`20px`
- 按钮：`16px`
- 阴影：
  - `shadow-soft`: 轻悬浮
  - `shadow-card`: 大卡片落影
  - `shadow-float`: CTA 和品牌按钮

## 全局样式入口

- Tailwind 主题映射：[tailwind.config.ts](/home/jerry/projects/foodfirst/tailwind.config.ts)
- 全局令牌与语义类：[globals.css](/home/jerry/projects/foodfirst/src/app/globals.css)

### 当前复用语义类

- `.surface-card`：白色主卡片容器
- `.surface-muted`：浅底信息卡
- `.button-primary`：主按钮
- `.button-secondary`：次按钮
- `.section-kicker`：分区英文眉题
- `.tag-chip`：标签胶囊

## 组件结构

### 基础组件

- `BrandLogo`：[brand-logo.tsx](/home/jerry/projects/foodfirst/src/components/ui/brand-logo.tsx)
- `Navbar`：[navbar.tsx](/home/jerry/projects/foodfirst/src/components/ui/navbar.tsx)
- `SearchBar`：[search-bar.tsx](/home/jerry/projects/foodfirst/src/components/ui/search-bar.tsx)
- `VoteButton`：[vote-button.tsx](/home/jerry/projects/foodfirst/src/components/ui/vote-button.tsx)
- `RandomFoodButton`：[random-food-button.tsx](/home/jerry/projects/foodfirst/src/components/ui/random-food-button.tsx)

### 内容组件

- `RestaurantCard`：[restaurant-card.tsx](/home/jerry/projects/foodfirst/src/components/ui/restaurant-card.tsx)
- `FoodCard`：[food-card.tsx](/home/jerry/projects/foodfirst/src/components/ui/food-card.tsx)
- `CommentCard`：[comment-card.tsx](/home/jerry/projects/foodfirst/src/components/ui/comment-card.tsx)
- `CommentBoard`：[comment-board.tsx](/home/jerry/projects/foodfirst/src/components/ui/comment-board.tsx)

### 页面级组件

- 首页体验页：[home-experience.tsx](/home/jerry/projects/foodfirst/src/components/home/home-experience.tsx)
- 店铺详情页：[restaurant-page.tsx](/home/jerry/projects/foodfirst/src/components/ui/restaurant-page.tsx)
- 地图找店页：[map-experience.tsx](/home/jerry/projects/foodfirst/src/components/map/map-experience.tsx)

## 页面布局说明

### 首页

- 顶部品牌导航
- 大型 Hero 区：学校联盟、搜索、场景、随机吃什么
- 推荐店铺
- 热门单品
- 附近餐馆
- 社区留言热议

### 店铺详情页

- 左右双栏 Hero：招牌菜视觉 + 店铺信息与投票
- 菜单亮点区
- 社区留言板
- 决策速览卡
- 附近替代选项

### 地图找店页

- 顶部总览条：当前筛选、店铺数量、人数
- 左侧筛选栏
- 中间校园食图
- 右侧轻辅助推荐与店铺列表

## 后续扩展建议

- 为 `VoteButton` 增加微动效状态和已投票反馈
- 将地图页筛选条件写回 URL，增强分享和演示稳定性
- 继续把共建页和商家侧页面替换到同一套 `surface-card` / `button-*` 体系
