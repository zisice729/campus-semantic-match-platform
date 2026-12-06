# Campus Semantic Match Platform

基于大语言模型的校园闲置物品语义匹配平台。

## 项目状态

项目已完成第一阶段工程初始化和后端基础框架。

## 当前目录

- `backend/`：Node.js、Express、TypeScript、Prisma 后端
- `frontend/`：Vue 3 用户端
- `admin/`：Vue 3 管理端
- `database/`：数据库说明
- `evaluation/`：离线评估脚本和数据
- `docs/`：系统架构和开发计划

## 技术路线

- 后端：Node.js、Express、TypeScript、Prisma
- 用户端：Vue 3、Vite
- 管理端：Vue 3、Vite、Element Plus
- 数据库：MySQL 8.0
- 基础设施：Redis、BullMQ、Docker Compose
- 模型接入：OpenAI 兼容接口

## 本地启动基础服务

```bash
docker compose up -d
```

## 启动后端

```bash
cd backend
cp ../.env.example .env
npm install
npm run prisma:generate
npm run dev
```

健康检查接口采用 POST：

```bash
curl -X POST http://localhost:3000/api/v1/system/health \
  -H "Content-Type: application/json" \
  -d "{}"
```

后续开发文档位于 `docs/` 目录。
