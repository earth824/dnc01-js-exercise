ผลลัพธ์ในบรรทัดที่มี \* มีค่าเป็นอะไรและเพราะอะไร

```js
let user = {
  name: 'John',
  sayHi: function () {
    console.log(this.name);
  },
};

user.sayHi(); // * john : sayHi is called by user ==> this === user ===> console.log(this.name) = console.log(user.name)
```
