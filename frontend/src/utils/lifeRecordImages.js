/** 列表单行最多展示的格子数 */
export const LIFE_RECORD_LIST_PREVIEW = 10

/**
 * 列表预览：≤10 张全部展示；超过 10 张时第 10 格叠加 +N
 * @returns {{ src: string, index: number, overlay: number | null }[]}
 */
export function getListPreviewImages(images = []) {
  if (!images.length) return []

  if (images.length <= LIFE_RECORD_LIST_PREVIEW) {
    return images.map((src, index) => ({
      src,
      index,
      overlay: null,
    }))
  }

  const preview = []

  for (let i = 0; i < LIFE_RECORD_LIST_PREVIEW - 1; i += 1) {
    preview.push({ src: images[i], index: i, overlay: null })
  }

  preview.push({
    src: images[LIFE_RECORD_LIST_PREVIEW - 1],
    index: LIFE_RECORD_LIST_PREVIEW - 1,
    overlay: images.length - LIFE_RECORD_LIST_PREVIEW,
  })

  return preview
}
