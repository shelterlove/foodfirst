# 饭为大 MVP 目录建议

## 目录分层

```text
foodfirst/
├─ docs/                      # 目录规划、产品说明
├─ public/                    # 静态资源
├─ src/
│  ├─ app/                    # Next.js App Router 页面
│  │  ├─ page.tsx             # 首页
│  │  ├─ map/                 # 地图找店页
│  │  ├─ stores/[slug]/       # 店铺详情页
│  │  ├─ contribute/          # 用户共建页
│  │  └─ merchant/            # 商家认领与后台
│  ├─ components/
│  │  ├─ home/                # 首页专属组件
│  │  └─ shared/              # 复用 UI 组件
│  ├─ data/                   # 本地 mock data
│  ├─ lib/                    # 规则引擎、工具函数
│  └─ types/                  # 领域类型定义
├─ package.json
├─ tailwind.config.ts
└─ tsconfig.json
```

## mock data 设计

- `campuses.ts`：学校联盟、校区主题和默认展示信息
- `scenes.ts`：学生吃饭场景快捷入口
- `stores.ts`：店铺基础资料、标签、状态、优惠、AI 总结素材
- `rankings.ts`：热门榜、性价比榜、夜宵榜、本周特惠
- `reviews.ts`：正式评价系统的结构化数据
- `messages.ts`：留言板数据与商家回复
- `merchant-dashboard.ts`：商家后台轻量数据看板
- `community.ts`：用户共建记录、引导字段、社区热点
- `merchant-operations.ts`：菜单、营业时间、活动等商家后台 mock data
- `mock-ai.ts`：规则式 AI 推荐与摘要生成

这套结构直接覆盖 P0 首页 / 地图找店 / 店铺详情，也能为 P1 商家认领、用户共建和商家后台复用。
