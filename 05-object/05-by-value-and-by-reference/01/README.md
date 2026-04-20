บรรทัดที่มี \* , ** , \*** ให้ผลลัพธ์เป็นอะไร เพราะอะไร

```js
const product1 = { name: 'Coke', price: 18, size: '500mL' };

const product2 = product1;
product2.name = 'Pepsi';
product2.price = 19;

console.log(product1); // * name: 'Coke', price: 18, size: '500mL'
console.log(product2); // ** name: 'Pepsi', price: 19, size: '500mL' : product 1 and product2 refer same object changging in product2 also change in product1
console.log(product1 === product2); // *** true : Object are compared by referance, not by value
```
