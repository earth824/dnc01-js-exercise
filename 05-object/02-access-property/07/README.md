บรรทัดที่มี \* และ \*\* ให้ผลลัพธ์เป็นอะไร เพราะอะไร

```js
const user = {
  email: 'cc@gmail.com',
  isActive: true,
};

user.isActive = false;
console.log(user); // * email: 'cc@gmail.com' isActive: false
user = {};
console.log(user); // ** Uncaught TypeError: Assignment to constant variable. because user object define is constant ; constant can not be re-assaigned but can modify
```
