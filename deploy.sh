#!/bin/bash
# SEO工具站部署脚本
# 用法: bash deploy.sh your-domain.com

if [ -z "$1" ]; then
  echo "用法: bash deploy.sh <你的域名>"
  echo "例如: bash deploy.sh toolbox.example.com"
  exit 1
fi

DOMAIN="$1"

echo ">>> 替换域名为: $DOMAIN"

# 替换所有文件中的 your-domain.com
for f in $(grep -rl "your-domain.com" --include="*.html" --include="*.xml" --include="*.txt" .); do
  # macOS 用 sed -i ''，Linux 用 sed -i
  if [[ "$OSTYPE" == "darwin"* ]]; then
    sed -i '' "s/your-domain\.com/${DOMAIN}/g" "$f"
  else
    sed -i "s/your-domain\.com/${DOMAIN}/g" "$f"
  fi
  echo "  已更新: $f"
done

echo ""
echo ">>> 部署完成！"
echo ""
echo "接下来你需要做的："
echo "  1. 将整个目录上传到服务器（或用 Cloudflare Pages / Vercel / Netlify）"
echo "  2. 推荐用 Cloudflare Pages（免费）: https://pages.cloudflare.com/"
echo "     - 连接 GitHub 仓库，自动部署"
echo "     - 自带 CDN、HTTPS、全球加速"
echo "  3. 申请 Google AdSense: https://www.google.com/adsense/"
echo "     - 替换页面中的广告占位符为 AdSense 代码"
echo "  4. 提交 sitemap 到 Google Search Console"
echo ""
echo ">>> 免费托管推荐:"
echo "  - Cloudflare Pages (推荐): 无限流量，全球CDN"
echo "  - Vercel: 每月100GB流量"
echo "  - Netlify: 每月100GB流量"
echo "  - GitHub Pages: 免费，适合静态站"
