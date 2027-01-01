# abechen.com

Abe Chen（陳偉信）的個人網站，分享我的想法和技術知識。

網站：https://abechen.com

使用 Next.js、React、Tailwind CSS、Content Collections 和 WebGL，部署在 Vercel。

## 本機啟動

需要 Node.js 24 和 pnpm。

```bash
pnpm install
pnpm dev
```

打開 http://localhost:3000 就能看到網站。

## 內容放在哪裡

- `data/posts`：文章
- `data/authors/default.mdx`：About 頁
- `data/projectsData.ts`：Projects 頁
- `data/siteMetadata.ts`：網站名稱、描述和社群連結
