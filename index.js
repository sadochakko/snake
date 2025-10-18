//初始化游戏
//1.生成三个蛇身一个蛇头
//2.生成一个食物
var container = document.getElementsByClassName('container')[0];
var stop = document.getElementsByClassName('stop')[0];
var start = document.getElementsByClassName('start')[0];
var score = 0;

function initDom(target){
    target.domContent = document.createElement('div');
    target.domContent.style.width = snakeSize + 'px';
    target.domContent.style.height = snakeSize + 'px';
    target.domContent.style.position = 'absolute';
    if (target.flag === 'head'){
        target.domContent.style.background = 'url("head.png") center/contain repeat';
    }else{
        target.domContent.style.background = 'green';
        target.domContent.style.borderRadius= '50%';
    }
}

function drawBody(){
    var len = snake.snakePos.length-1;

    if(len <=2){
        for(var i = 0; i <= 2;i++){
            var newbody = {x:0,y:0,domContent:'',flag:'body'}
            initDom(newbody);
            newbody.x = i;
            newbody.y = 0;
            newbody.domContent.style.left = newbody.x*snakeSize + 'px';
            newbody.domContent.style.top = newbody.y*snakeSize + 'px';
            console.log(newbody);
            snake.snakePos.push(newbody);  
            console.log(snake.snakePos);
            container.append(newbody.domContent);
        }
    }else{
        var newbody = {x:0,y:0,domContent:'',flag:'body'}
        initDom(newbody);

        if(snake.snakePos[0].x === snake.snakePos[1].x){
            if(snake.snakePos[0].y < snake.snakePos[1].y){
                newbody.y = snake.snakePos[0].y - 1;
                newbody.x = snake.snakePos[0].x; 
            }else{
                newbody.y = snake.snakePos[0].y + 1;
                newbody.x = snake.snakePos[0].x; 
            }
        }else{
            if(snake.snakePos[0].x < snake.snakePos[1].x){
                newbody.y = snake.snakePos[0].y;
                newbody.x = snake.snakePos[0].x - 1; 
            }else{
                newbody.y = snake.snakePos[0].y;
                newbody.x = snake.snakePos[0].x + 1; 
            }
        }
        newbody.domContent.style.left = newbody.x*snakeSize + 'px';
        newbody.domContent.style.top = newbody.y*snakeSize + 'px';
        snake.snakePos.splice(0,0,newbody);
        container.append(newbody.domContent);
    }
}

//判断头方向的角度
function setAngle(flag){
    switch (flag){
        case 'up':
            return -90;
        case 'down':
            return 90;
        case 'left':
            return 180;
        case 'right':
            return 0;
    }
}

function drawHead(){
    var angle = 0;
    var len = snake.snakePos.length-1;
    var oldbody = snake.snakePos[len];
    var newhead = {x:oldbody.x + snake.direction.x,y:oldbody.y + snake.direction.y,domContent:'',flag:'head'}
    initDom(newhead);
    newhead.domContent.style.left = newhead.x*snakeSize + 'px';
    newhead.domContent.style.top = newhead.y*snakeSize + 'px';
    angle = setAngle(snake.direction.flag);//每次按键改变头方向
    newhead.domContent.style.transform =`rotate(${angle}deg)`;
    snake.snakePos.push(newhead);
    container.append(newhead.domContent);
    console.log(snake.snakePos);
}

function drawFood(food){
    while(true) {
        if(food.domContent === ''){
            x = parseInt(Math.random()*30);
            y = parseInt(Math.random()*30);
            food.x = x;
            food.y = y;
                if ( x >= 1 && x <= 30 && y<= 30 && y >= 1){
                    food.domContent = document.createElement('div');
                    food.domContent.classList.add('food');
                    food.domContent.style. width = snakeSize + 'px';
                    food.domContent.style. height = snakeSize + 'px';
                    food.domContent.style. position = 'absolute';
                    food.domContent.style. left = x*snakeSize + 'px';
                    food.domContent.style. top = y*snakeSize + 'px';
                    food.domContent.style.background = 'url("image.png") center/contain repeat '; 
                    console.log(food.domContent);
                    container.append(food.domContent);
                    break;
                }
             }
        }
}

//移动
function snakeMove(){
    var len = snake.snakePos.length-1;
    var oldhead = snake.snakePos[len];
    console.log(oldhead);
    
    oldhead.domContent.style.background = 'green';
    oldhead.domContent.style.borderRadius= '50%';//原头变身体
    drawHead();//新头
    container.removeChild(snake.snakePos[0].domContent);
    snake.snakePos.splice(0,1);//删除最后一个身体

}
//移动速度
var speed = 100;
//自动移动


function handleKeydown(e){
    switch(e.key){
        case 'ArrowUp':
            if(snake.direction.flag !== 'down'){
                snake.direction = directionNum[0];
            }
            break;
        case 'ArrowDown':
            if(snake.direction.flag !== 'up'){
                snake.direction = directionNum[1];
            }
            break;
        case 'ArrowLeft':
            if(snake.direction.flag !== 'right'){
                snake.direction = directionNum[2];
            }
            break;
        case 'ArrowRight':
            if(snake.direction.flag !== 'left'){
                snake.direction = directionNum[3];
            }
            break;
    }
}



// 检测是否碰撞蛇身/墙壁/食物
function isCollide(x, y) {
    // 判断撞墙
    if (x < 0 || x > 29 || y < 0 || y > 29) {
        alert('撞墙了');
        snakeInfo.isCollide = true;
        handleGameOver();
        return;
    }
    // 判断是否撞到蛇身（不包括最后一个位置，即蛇头）
    for (let i = 0; i < snake.snakePos.length - 2; i++) {
        if (x === snake.snakePos[i].x && y === snake.snakePos[i].y) {
            alert('撞到蛇身');
            snakeInfo.isCollide = true;
            handleGameOver();
            return;
        }
    }

    // 判断是否吃到食物
    if (x === food.x && y === food.y) {
        console.log('吃到食物');
        snakeInfo.isEat = true;
    }
    if (snakeInfo.isEat) {
        snakeInfo.isEat = false;
        food.domContent = '';
        let oldFood = document.getElementsByClassName('food')[0];
        container.removeChild(oldFood);
        drawFood(food);
        drawBody();
        score++;
    }else{}
}


//游戏是否结束
function handleGameOver() {
    if (window.confirm(`游戏结束！吃掉${score}个米，是否重新大战米画师？`) ){
        // 继续游戏
        resetGame();
    } else {
        // 结束游戏
        alert('游戏结束');
        start.style.display = 'block';
        score = 0;
        
        //解绑事件，解绑定时器
        document.removeEventListener("keydown", handleKeydown);
        clearInterval(setTimer);
        setTimer = undefined;

        //清空元素
        container.innerHTML = '';

        //重置游戏配置 
        score = 0;
        snakeInfo = { isCollide: false, isEat: false };
        food = { x: 0, y: 0, domContent: '' };
        snake.snakePos = [];
        snake.direction = { x: 1, y: 0, flag: 'right' };


    }
}




function resetGame(){
    start.style.display = 'block';
    score = 0;
    
    //解绑事件，解绑定时器
    document.removeEventListener("keydown", handleKeydown);
    clearInterval(setTimer);
    setTimer = undefined;

    //清空元素
    container.innerHTML = '';

    //重置游戏配置 
    score = 0;
    snakeInfo = { isCollide: false, isEat: false };
    food = { x: 0, y: 0, domContent: '' };
    snake.snakePos = [];
    snake.direction = { x: 1, y: 0, flag: 'right' };
    main();

}

function main (){
    drawBody();
    drawHead();
    drawFood(food);
    snakeMove();
    document.addEventListener("keydown", handleKeydown);
    setTimer = setInterval(function(){
        var len =snake.snakePos.length -1;
        snakeMove();
        isCollide(snake.snakePos[len].x,snake.snakePos[len].y);
    },speed);

}


document.addEventListener('click',function (e){
    switch(e.target.className){
        case 'container':
            stop.style.display = 'block';
            start.style.display = 'none';
            document.removeEventListener("keydown", handleKeydown);
            clearInterval(setTimer);
            break;
        case 'start':
            main();
            break;
        case 'stop':
            document.addEventListener("keydown", handleKeydown);
            setTimer = setInterval(function(){
                var len =snake.snakePos.length -1;
                snakeMove();
                isCollide(snake.snakePos[len].x,snake.snakePos[len].y);
            },speed);
            break;
    }
})

//蛇移动
//1.生成新的蛇头
//2.旧蛇头改为新蛇头
//3.删除最后一个蛇身

//控制蛇移动
//1.绑定键盘方向
//2.根据键盘方向蛇移动

//蛇自动移动
//1.根据键盘方向判断自动移动方向
//2.定时器重复调用蛇移动

//判断碰撞
//1.是否撞墙，是否撞蛇身，是否吃到食物

//游戏结束
//1.重新开始游戏
//2.结束游戏，解除定时器接触事件绑定

//吃到食物

