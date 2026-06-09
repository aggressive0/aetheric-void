const COS_BASE = "https://2018928-1413600525.cos.ap-guangzhou.myqcloud.com/images";

/** 78 枚数据槽位 (0–21 大牌, 22–35 权杖, 36–49 圣杯, 50–63 宝剑, 64–77 星币)。
 *  真实牌面索引 ≤ 77，其余降级为牌背。
 *  所有图片使用 COS CDN 路径，配合 crossOrigin="anonymous" 防止 html2canvas 跨域污染。 */
export function getCardImagePath(cardIndex: number): string {
  const index = Number(cardIndex);
  if (!Number.isFinite(index)) {
    return `${COS_BASE}/cardback.png`;
  }
  return index <= 77 ? `${COS_BASE}/${index}.png` : `${COS_BASE}/cardback.png`;
}