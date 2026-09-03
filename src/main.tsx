import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

// 站点可能部署在 GitHub Pages 子路径（/<仓库名>/）下，BrowserRouter 需要
// basename 才能生成带前缀的 URL；基路径由 index.html 在路由还原脚本
// 改写地址前探测写入（见 index.html 与 public/404.html）。
const basename = (window as { __MV_BASE__?: string }).__MV_BASE__ || '/'

// No StrictMode: it double-invokes effects and restarts canvas/rAF previews.
createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename={basename}>
    <App />
  </BrowserRouter>,
)
