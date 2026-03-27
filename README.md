# HTML5 Canvas Flappy Bird

这是一个基于 HTML5 Canvas 的 Flappy Bird 小游戏。项目可以直接在浏览器中运行，并支持通过 GitHub Pages 进行在线部署。

## 项目结构

项目结构清晰，包含核心的前端代码文件及独立存放图片资源的 `resources` 文件夹。

```
Flappy_anan/
│
├── index.html          # 游戏主页面
├── style.css           # 页面样式文件
├── script.js           # 游戏核心逻辑（使用Canvas渲染与控制代码）
├── generate_assets.js  # 快速生成游戏所需占位SVG图的脚本（用于初始化项目资源）
├── README.md           # 项目说明文档
│
└── resources/          # 存放所有的图片资源，游戏通过相对路径动态加载
    ├── bird.svg        # 鸟类角色图片
    ├── bg.svg          # 游戏背景图片
    ├── ground.svg      # 地面图片
    ├── pipe_top.svg    # 上方管道障碍物图片
    ├── pipe_bottom.svg # 下方管道障碍物图片
    ├── start.svg       # 游戏开始界面 UI 图片
    ├── gameover.svg    # 游戏结束界面 UI 图片
    ├── 0.svg           # 数字 0 分数图片
    ├── 1.svg           # 数字 1 分数图片
    ├── ...
    └── 9.svg           # 数字 9 分数图片
```

## `resources` 文件夹与图片用途说明

所有的游戏内可视元素都在 `resources` 目录下集中管理。这使得您能够轻松地替换自定义资源而无需更改核心代码：

1. **`bird.svg`**: 小鸟的形象图，游戏中随重力下落及玩家控制向上跳跃。
2. **`bg.svg`**: 游戏的天空/背景，固定渲染。
3. **`ground.svg`**: 游戏地面的图像，游戏中会产生向左移动的视觉效果。
4. **`pipe_top.svg`** 与 **`pipe_bottom.svg`**: 向左移动的管道障碍物。小鸟需要从它们中间穿过，碰到管道或地面游戏结束。
5. **`start.svg`**: 页面初始化后、游戏未开始时显示的 "GET READY" 提示图片。
6. **`gameover.svg`**: 游戏失败后展示的 "GAME OVER" 提示图片。
7. **`0.svg` - `9.svg`**: 在游戏进行及结束后，用来在屏幕上方展示当前得分。

您可以直接用相同名字的其他格式图片（如 `.png`, `.jpg`）替换这些 SVG。不过如果要改变扩展名，记得在 `script.js` 文件内的 `resources` 配置对象中修改对应的路径。

## 如何在 GitHub Pages 上部署

将本项目部署至 GitHub Pages 并在线运行只需几步：

1. **创建 GitHub 仓库**:
   - 登录 GitHub，点击右上角的 "+" -> "New repository"。
   - 给仓库命名（例如 `flappy-bird-canvas`），确保仓库设置为 **Public**。
   - 不要勾选 "Initialize this repository with a README"（如果本地已经有代码），点击 **Create repository**。

2. **将代码推送到仓库**:
   - 打开终端并切换到项目目录下。
   - 执行以下命令：
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/您的用户名/您的仓库名.git
     git push -u origin main
     ```

3. **开启 GitHub Pages 功能**:
   - 在您刚刚创建的 GitHub 仓库页面，点击顶部的 **Settings**（设置）选项卡。
   - 在左侧侧边栏中找到并点击 **Pages**。
   - 在 "Build and deployment" 下方的 **Source** 设置中，选择 **Deploy from a branch**。
   - 在 **Branch** 下拉菜单中，选择 `main` 分支，并将文件夹设置为 `/ (root)`，然后点击 **Save**。

4. **访问游戏**:
   - 保存后，页面上方会显示一段提示："Your site is live at https://您的用户名.github.io/您的仓库名/"（可能需要等待 1-2 分钟部署生效）。
   - 点击该链接即可在浏览器中试玩并分享给朋友！

## 玩法说明
- 按下 **空格键** 或在游戏区域内 **点击鼠标左键** 让小鸟往上飞。
- 躲避不断出现的绿色管道，每穿过一对管道得 1 分。
- 如果撞到管道或者掉落到地面上，游戏结束。游戏结束后再次按空格或点击即可重新开始。