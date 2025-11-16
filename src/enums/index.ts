export {}

//枚举： 一组可选的常量
//需求： 0 1 2 3 上下左右

// enum Direction {
//   Up =0,
//   Down =1,
//   Left =2,
//   Right = 3,
//
// }

//默认值是从0开始以此类推
// enum Direction {
//   Up,
//   Down,
//   Left,
//   Right
// }

// //如果给默认值一个数字 一样的
// enum Direction {
//   Up =8,
//   Down,
//   Left,
//   Right
// }

//可以是字符串
enum Direction {
  Up ='Up',
  Down='Down',
  Left = 'Left',
  Right='Right',
}
    //改变方向
   const  changDirection =(direction:Direction)=>{
     console.log(direction)
   }
   //使用枚举
   changDirection(Direction.Up)
