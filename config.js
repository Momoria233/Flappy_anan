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
        width: 34,           // 宽度
        height: 24,          // 高度
        hitboxPadX: 4,       // X轴碰撞内边距 (Task 2)
        hitboxPadY: 4,       // Y轴碰撞内边距 (Task 2)
        gravity: 900,        // 重力加速度 (像素/秒^2) (Task 1)
        jump: 280,           // 每次跳跃的速度 (像素/秒) (Task 1)
        maxFallSpeed: 450    // 最大下落速度 (像素/秒) (Task 3)
    },
    // 管道相关配置
    pipe: {
        width: 52,           // 管道宽度
        gap: 120,            // 上下管道之间的间距 (经典手感间距)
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
    }
};