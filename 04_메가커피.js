const megaCoffee = {
  name : '메가커피',
  menus : [
    {name : '아메리카노', price : 2000, category : '커피', options : ["HOT", "ICE"]},
    {name : '카페라떼', price : 3000, category : '커피', options : ["HOT", "ICE"]},
    {name : '딸기스무디', price : 4500, category : '음료', options : ["ICE"]},
    {name : '망고주스', price : 4000, category : '음료', options : ["ICE"]},
  ],
  orders : [
    {menuName : '아메리카노', option : 'ICE', quantity : 2},
    {menuName : '딸기스무디', option : 'ICE', quantity : 1},
    {menuName : '카페라떼', option : 'HOT', quantity : 3},
  ]
}
console.log("매장 이름 : " + megaCoffee.name)
console.log("첫 번째 메뉴 이름 : " + megaCoffee.menus[0].name)
console.log("두 번째 메뉴 가격 : " + megaCoffee.menus[1].price)
console.log("세 번째 메뉴 옵션 : " + megaCoffee.menus[2].options)
console.log('==================================')
console.log("첫 번째 주문 수량 : " + megaCoffee.orders[0].quantity)
console.log("두 번째 주문 메뉴 이름 : " + megaCoffee.orders[1].menuName)
console.log("세 번째 주문 옵션 : " + megaCoffee.orders[2].option)