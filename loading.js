(function () {
    const START_IMAGES = [
        "logo.png",
        "giantNut.png",
    ]
    const SECONDS_BEFORE_FIRST_DISPLAY = 1;
    const SECONDS_BETWEEN_IMAGES = 0;

    var startImageBackgroundDiv = document.getElementById('startImageBackgroundDiv');
    var startImageLogo = document.getElementById('startImageLogo');
    var startImageDiv = document.getElementById('startImageDiv');

    // 预加载 START_IMAGES 中的图片；按下标存入 loadedImages 以保证播放顺序与列表一致。
    let imagesLoaded = 0;
    let loadedImages = new Array(START_IMAGES.length);
    START_IMAGES.forEach((src, i) => {
        let img = new Image();
        img.onload = () => {
            loadedImages[i] = src;
            onImageSettled();
        };
        img.onerror = () => {
            console.warn("开始图片加载失败: " + src);
            onImageSettled();
        };
        img.src = src;
    });

    function onImageSettled() {
        imagesLoaded += 1;
        if (imagesLoaded >= START_IMAGES.length) start();
    }

    function start(){
        let playList = loadedImages.filter(Boolean); // 过滤加载失败的图片，保持原有顺序
        if (!playList.length) return; //如果没有加载图片，跳过加载
        let index = 0; // 下一张要播放的图片下标
        let fading = false; // 是否已进入最后淡出黑幕的阶段
        let finished = false;
        startImageBackgroundDiv.style.display = 'block';
        startImageBackgroundDiv.onclick = skipCurrentImage;

        startImageLogo.addEventListener('animationend', onLogoAnimationEnd);
        startImageDiv.addEventListener('animationend', onDivAnimationEnd);
        playNext();

        function onLogoAnimationEnd(e) {
            if (e.target !== startImageLogo || e.animationName !== 'startImage') return;
            playNext();
        }

        function onDivAnimationEnd(e) {
            if (e.target !== startImageDiv || e.animationName !== 'startImageDivDisappear') return;
            finish();
        }

        // 单击只跳过当前这一张图：有下一张就播下一张，已是最后一张则开始淡出
        function skipCurrentImage(){
            if (finished) return;
            if (fading) { // 淡出过程中点击则立刻关闭开场
                finish();
                return;
            }
            playNext();
        }

        function playNext(){
            if (finished || fading) return;
            if (index >= playList.length) {
                // 所有图片都已播完：立刻淡出黑幕，动画结束后由 finish 关闭
                fading = true;
                startImageLogo.classList.remove("startImageAnimation");
                startImageLogo.style.animationDelay = "";
                startImageDiv.classList.remove("startImageDivAnimation");
                startImageDiv.style.animationDelay = '0s'; //取消原css中的5s延迟
                void startImageDiv.offsetWidth;
                startImageDiv.classList.add("startImageDivAnimation");
                return;
            }

            let isFirst = (index === 0);
            startImageLogo.src = playList[index];
            index += 1;

            startImageLogo.classList.remove("startImageAnimation");
            void startImageLogo.offsetWidth; //触发 offsetWidth 的 getter，以强制浏览器立刻刷新布局。
            startImageLogo.style.animationDelay =
                (isFirst ? SECONDS_BEFORE_FIRST_DISPLAY
                         : SECONDS_BETWEEN_IMAGES)
                         + "s";
            startImageLogo.classList.add("startImageAnimation");
        }

        function finish(){
            if(finished) return;
            finished = true;
            startImageBackgroundDiv.style.display = "none";

            startImageLogo.classList.remove("startImageAnimation");
            startImageDiv.classList.remove("startImageDivAnimation");
            startImageLogo.style.animationDelay = "";
            startImageDiv.style.animationDelay = "";
        }
    }
})();
