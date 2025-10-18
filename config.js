var map = [];
var food = {x:0,y:0,domContent:''};

var directionNum = [
    {x:0,y:-1,flag:'up'},
    {x:0,y:1,flag:'down'},
    {x:-1,y:0,flag:'left'},
    {x:1,y:0,flag:'right'}
];

var snake = {
    direction:{x:1,y:0,flag:'right'},
    snakePos:[]
}

var snakeInfo = {
    isCollide:false,
    isEat:false
}

var snakeSize = 20;

