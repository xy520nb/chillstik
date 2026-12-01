# CHILLSTIK 建站说明

`chillstik.com` 的展示型官网，已按《建站要求.docx》的 4 项要求做好：5 款产品图 + 说明留白、21+ 年龄门、邮箱联系方式、预留支付/开店模块。

站点是纯静态站点（HTML + CSS + JS，无需数据库），可直接上线；后续要真卖货时再接 WooCommerce（步骤见第 3 节）。

---

## 1. 文件结构

```
chillstik/
├── index.html                 # 首页（年龄门 / 产品 / 品牌 / 支付预留 / 联系）
├── exit.html                  # 未满 21 岁的退出页
├── robots.txt                 # 已排除 exit.html
├── sitemap.xml
├── assets/
│   ├── css/style.css          # 全站样式（颜色、字体在这里改）
│   ├── js/main.js             # 年龄门（记住 30 天）、导航、滚动入场、复制邮箱
│   └── img/
│       ├── product-mint.jpg   # 5 张产品图（原图已旋转、裁切、压缩）
│       ├── product-purple.jpg
│       ├── product-blue.jpg
│       ├── product-bronze.jpg
│       ├── product-green.jpg
│       ├── collection.jpg     # 首屏五款合影
│       ├── og.jpg             # 微信/Twitter 分享卡片图 1200×630
│       └── favicon.svg
├── data-products.json         # 5 款产品的结构化数据（给后续购物车/接口用）
└── products-import.csv    # WooCommerce 商品导入表
```

---

## 2. 最快上线（10 分钟）

**推荐：Cloudflare Pages（免费、自动 HTTPS）**

1. 登录 Cloudflare → `Workers & Pages` → `Create` → `Pages` → `Upload assets`。
2. 把 `chillstik` 文件夹里的**全部文件**拖进去（`index.html` 必须在根目录），点 Deploy。
3. 得到 `xxx.pages.dev` 临时地址，检查页面正常。
4. 项目 → `Custom domains` → 添加 `chillstik.com`，按提示把域名接入 Cloudflare（改 NS 或加 CNAME），几分钟生效。

**已有虚拟主机（FTP 方式）**

1. 用 FTP 把 `chillstik` 内的文件传到 `public_html`（或 `wwwroot`）根目录。
2. 域名 DNS 加 A 记录指向主机 IP；主机面板里开 HTTPS（Let's Encrypt 免费证书）。

**GitHub Pages**

1. 新建仓库，上传全部文件；仓库根目录加一个 `CNAME` 文件，内容只写 `chillstik.com`。
2. Settings → Pages → 选 main 分支；域名 DNS 加 CNAME 指向 `<用户名>.github.io`。

> 上线后把 `index.html`、`sitemap.xml`、`robots.txt` 里的 `https://chillstik.com` 换成实际域名即可（目前已是 chillstik.com）。

---

## 3. 打开支付 / 正式开店（WooCommerce）

现在页面里的结账区是**预留状态**（虚线框、按钮置灰），不会产生订单。要真卖货时按下面顺序做：

1. **主机**：买支持 WordPress 的主机（PHP 8.2+ / MySQL，SiteGround、Hostinger、Cloudways 都行），一键安装 WordPress。
2. **装 WooCommerce**：后台 → 插件 → 安装 `WooCommerce` → 按向导填币种（建议 USD）、地址、税率。
3. **导入商品**：WooCommerce → 产品 → `导入` → 上传 `products-import.csv`（5 款已含 SKU `CS-01`~`CS-05`、分类、图片链接）。
   - 图片列指向 `https://chillstik.com/...`，所以**先完成第 2 节上线**，或把图片先传进 WordPress 媒体库再改这一列。
   - `Regular price` 现在是空的，填好价格再上架，避免显示 0 元。
4. **主题**：装免费主题 `Blocksy` 或 `Astra`，配色照抄现在的设计：
   - 纸色 `#F4F0E8` / 深纸 `#ECE6DA` / 墨色 `#14110E` / 黄铜 `#9A7B4F` / 深色区 `#100E0C`
   - 标题字体 `Cormorant Garamond`（衬线），正文字体 `Inter`
5. **年龄门**：装一个 WooCommerce 兼容的 Age Verification 插件（搜 `Age Gate` / `Age Verification`），设置最小年龄 21、可选“记住 30 天”；结账页再开一次年龄确认，防止绕过首页。
6. **支付**：WooCommerce → 设置 → 付款 → 开 `Stripe`（信用卡、Apple/Google Pay）或 `PayPal`。先用测试模式跑通一笔订单，再切正式密钥。
7. **把预留区换成真结账**：把 `index.html` 里 `<section class="section module" id="order">` 整段替换成 WooCommerce 短代码：

```html
[woocommerce_cart]
[woocommerce_checkout]
```

（WordPress 里放短代码要用页面/区块编辑器，不能直接写进 .html 文件。）

---

## 4. 上线前必须确认的合规点

- **年龄**：美国联邦 Tobacco 21 要求 21+，线上销售还需按州做年龄验证与配送限制；欧盟多数国家是 18+。现在门页写的是 21，若要卖给 18+ 市场需同时改文案和插件设置。
- **中国大陆**：禁止通过互联网销售电子烟及加热不燃烧烟草制品。**不要**在中国大陆投放带支付的版本，展示站也不要挂购买按钮，避免违规。
- **商标**：`TEREA®`、`IQOS®` 是菲莫国际（PMI）的商标，页脚已声明本站与其无关联、未获授权。若要做自有品牌销售，包装与命名需替换或取得授权。
- **宣称**：不要写“更健康”“无害”“帮助戒烟”等健康声明，这类表述在多数市场违法。

---

## 5. 日常改文案

- **产品说明（留白处）**：打开 `index.html`，搜索 `产品说明留白`，共有 5 处。在对应 `<div class="p-desc" ...></div>` 中间写文字即可，留白高度会自动撑开；写完可删掉 `data-blank="..."` 属性，占位灰字就不再显示。
- **联系方式**：全局搜索 `chillstik@gmail.com`（页头、联系区、页脚、隐私说明共 4 处）。
- **价格**：展示站现在不露价格。要显示时，在每张卡的 `.p-foot` 里加 `<span>$ 价格</span>`。
- **导航/栏目名**：`index.html` 顶部 `<nav class="head__nav">`。
- **配色字体**：`style.css` 开头 `:root` 变量区。

---

## 6. 已做的交互（可直接验证）

- 首次进入弹 21+ 门页，点“I am 21 or older”进站；选择记在本机 `localStorage`，30 天内不再弹。
- 点 `Exit` 或按 `Esc` 跳到 `exit.html`（有劝退与戒烟提示）。
- 手机端自动折叠导航；图片懒加载；支持“减少动效”系统设置。
- 联系区 `Copy` 按钮一键复制邮箱。
