// 使用 import.meta.glob 动态导入所有 SVG 文件作为 Vue 组件
const icons = import.meta.glob("./*.svg", { query: "?component", import: "default", eager: true });

// 创建一个函数来导出所有图标组件
function getIcons() {
  const exportedIcons: Record<string, any> = {};
  for (const path in icons) {
    const fileName = path.split("/").pop()?.replace(".svg", "") || "";
    const componentName = `Icon${fileName.charAt(0).toUpperCase() + fileName.slice(1)}`;
    exportedIcons[componentName] = icons[path];
  }
  return exportedIcons;
}

const allIcons = getIcons();

export default allIcons;
