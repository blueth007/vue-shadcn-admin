https://shadcn-admin.netlify.app/
https://github.com/satnaing/shadcn-admin

react :-> vue 语法替换

```
\b(\w+)=\{([^}]*)\}
:$1="$2"

```

react 中useState 函数转为 vue

```
const [rowSelection, setRowSelection] = useState({})
转为vue3代码
const rowSelection=ref({});
function setRowSelection: (updaterOrValue) => {
    rowSelection.value = typeof updaterOrValue === "function" ? updaterOrValue(pagination.value) : updaterOrValue;
    console.log("rowSelection", rowSelection);
  },
```

rtl->lrt阅读左右方向切换时候 x 按钮不反向问题：right_4 -> end-4
sheetContent 添加side="direction";

```
SheetContent ->right_4 -> end-4
import { useDirection } from "@/context/direction-provider";
const { dir } = useDirection();
const direction = computed(() => dir.value === 'ltr' ? 'right' : 'left');
```

sidebar 修改left->start right-> end 则不需要side=‘direction\<right\|left\>’

```
57      'fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[inset-inline,width] duration-200 ease-linear md:flex',
59        ? 'start-0 group-data-[collapsible=offcanvas]:start-[calc(var(--sidebar-width)*-1)]'
60        : 'end-0 group-data-[collapsible=offcanvas]:end-[calc(var(--sidebar-width)*-1)]',
```

Command 组件中默认没有开启 :highlightOnHover="true"，在item中hover就显示出了高亮属性
