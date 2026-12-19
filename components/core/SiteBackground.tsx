/**
 * 全站背景层: 深色科技风
 * 蓝黑渐变底 + 青/蓝/紫光晕 + 双层科技网格 + 底部透视网格地面 + 扫描光带 + 星点 + 暗角 + 噪点
 * 纯 CSS 实现, 固定在视口, 不参与交互; 动画在 prefers-reduced-motion 下由全局样式关闭
 */
export default function SiteBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05070d]"
    >
      {/* 底色: 顶部微亮的蓝黑渐变 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-10%,#0b1626_0%,#060a13_52%,#03050a_100%)]" />

      {/* 漂浮光晕 */}
      <div className="tech-orb tech-orb-cyan" />
      <div className="tech-orb tech-orb-blue" />
      <div className="tech-orb tech-orb-violet" />

      {/* 双层科技网格 */}
      <div className="tech-grid absolute inset-0" />

      {/* 底部透视网格地面 */}
      <div className="tech-floor" />

      {/* 扫描光带 */}
      <div className="tech-scan" />

      {/* 星点 */}
      <div className="tech-stars absolute inset-0" />

      {/* 暗角 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_62%_at_50%_35%,transparent_40%,rgba(1,3,8,0.62)_100%)]" />

      {/* 细噪点 */}
      <div className="bg-noise absolute inset-0" />
    </div>
  );
}
