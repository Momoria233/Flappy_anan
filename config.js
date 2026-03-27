// 游戏配置参数
const GAME_CONFIG = {
    // 画面刷新配置
    canvas: {
        width: 320,
        height: 480
    },
    // 小鸟相关配置
    bird: {
        startX: 50,          // 初始X坐标
        width: 68,           // 宽度 (适应新素材)
        height: 68,          // 高度 (适应新素材)
        hitboxPadX: 20,      // X轴碰撞内边距 (根据新图片透明区域调整)
        hitboxPadY: 20,      // Y轴碰撞内边距 (根据新图片透明区域调整)
        gravity: 900,        // 重力加速度 (像素/秒^2) (Task 1)
        jump: 280,           // 每次跳跃的速度 (像素/秒) (Task 1)
        maxFallSpeed: 450,   // 最大下落速度 (像素/秒) (Task 3)
        // 旋转角度限制 (Task 1)
        rotation: {
            minAngle: -5,    // 最大仰角 (度)
            maxAngle: 15     // 最大俯角 (度)
        }
    },
    // 管道相关配置
    pipe: {
        width: 52,           // 管道宽度
        gap: 150,            // 上下管道之间的间距 (因角色变大，稍微增加间距)
        dx: 150,             // 管道向左移动的速度 (像素/秒) (Task 1)
        spawnInterval: 1.5,  // 生成新管道的间隔 (秒) (Task 1)
        minHeight: 50        // 管道最小高度 (Task 4)
    },
    // 场景移动速度
    bg: {
        speed: 30            // 背景向左移动的速度 (像素/秒) (Task 1)
    },
    ground: {
        height: 100,         // 地面高度 (Task 4)
        speed: 150           // 地面向左移动的速度(像素/秒) (Task 1)
    },
    // UI 边距 (Task 4)
    ui: {
        scoreMargin: 2,
        scoreWidth: 24,
        scoreHeight: 36
    },
    // 难度递增机制
    difficulty: {
        initialMultiplier: 1.0,  // 初始速度倍率
        multiplierStep: 0.05,    // 每次得分增加的倍率步长
        maxMultiplier: 2.0       // 速度倍率上限
    }
};

// 游戏资源配置
const GAME_RESOURCES = {
    // 基础图片资源
    images: {
        bg: 'resources/bg.svg',
        ground: 'resources/ground.svg',
        pipe_top: 'resources/pipe_top.svg',
        pipe_bottom: 'resources/pipe_bottom.svg',
        start: 'resources/start.svg',
        gameover: 'resources/gameover.svg'
    },
    // 小鸟多样式配置
    birds: [
        {name: 'Anan', avatar: 'resources/character/Anan_frame_1.png', open: 'resources/character/Anan_frame_1.png', blink: 'resources/character/Anan_frame_2.png'},
        {name: 'Ema', avatar: 'resources/character/Ema_frame_1.png', open: 'resources/character/Ema_frame_1.png', blink: 'resources/character/Ema_frame_2.png'},
        {name: 'Yuki', avatar: 'resources/character/Yuki_frame_1.png', open: 'resources/character/Yuki_frame_1.png', blink: 'resources/character/Yuki_frame_2.png'},
        {name: 'Hanna', avatar: 'resources/character/hanna_frame_1.png', open: 'resources/character/hanna_frame_1.png', blink: 'resources/character/hanna_frame_2.png'}
    ],
    // 计分板数字图片前缀和后缀（0.svg, 1.svg ... 9.svg）
    numbers: {
        prefix: 'resources/',
        suffix: '.svg',
        count: 10
    }
};