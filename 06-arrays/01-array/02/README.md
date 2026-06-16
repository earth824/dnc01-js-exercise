ผลลัพธ์ในบรรทัด \* มีค่าเป็นอะไรและเพราะอะไร

```js
const arr = [1, 2, 4];
const newArr = arr;

arr[0] = 3;
console.log(newArr[0]); // * 3 ; newArr point to the same object of arr when change value arr[0] = 3 it effect to newArr
```
