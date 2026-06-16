โค้ดด้านล่างทำงานได้ปกติหรือไม่

```js
let i = 0;
while (i != 10) {
  i += 0.2;
} // infinite loop : because i = 10.0000000001 not exactly 10 JavaScript does not store decimals exactly
```
