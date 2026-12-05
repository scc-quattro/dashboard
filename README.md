# SCC Quattro 决赛看板

THU2612 的清华大学学生超算竞赛决赛看板，发布在 [GitHub Pages](https://scc-quattro.github.io/dashboard/)。本目录对应发布分支 `gh-pages`。

## 更新记录

编辑 [status.json](status.json)。四题的 `status` 填当前阶段，`result` 填决赛实测结果和单位。尚无记录时保留 `null`。SuperJUNO 在对应测例行记录同一最终作业的编号、TOTAL 秒数、PE 和 tvE 校验结果（`PASS` / `FAIL`）、退出码。材料交付分别登记 REPORT、海报和答辩 PPT。将 `updatedAt` 更新为带时区的实际记录时间。

页面每分钟读取已发布的状态文件，也可以手动刷新。官网提交结果可在[官方榜单](https://lab.cs.tsinghua.edu.cn/scc/ranklist/finals/)核对。

## 预览与发布

从本目录启动本地预览，再在浏览器打开终端显示的端口。

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

多人更新时，先同步 `gh-pages`，再编辑对应条目。公开状态所需的修改可以直接提交到此分支。

```bash
git pull --ff-only origin gh-pages
# 编辑 status.json 后
python3 -m json.tool status.json >/dev/null
git add -- status.json
git commit -m "更新决赛进展"
git push origin gh-pages
```

浏览器通过同目录的 HTML、CSS、JavaScript 和 JSON 展示记录。GitHub Pages 发布完成后，在[线上状态文件](https://scc-quattro.github.io/dashboard/status.json)可核对记录时间。
