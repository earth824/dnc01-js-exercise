// (function () {
//   // Insert code here

//   const array1 = [9, 17, 23, 5];
//   // ค่าที่มากกว่า 10
//   const filteredArray1 = array1.filter((value) => value > 10);
//   console.log(filteredArray1);

//   const array2 = [1, 2, 3, 4];
//   // ค่าที่เป็นเลขคี่
//   const filteredArray2 = array2.filter((value) => value % 2 !== 0);
//   console.log(filteredArray2);

//   const array3 = [1, '1', 2, {}];
//   // ค่าที่ประเภทข้อมูลเป็น Number
//   const filteredArray3 = array3.filter((value) => typeof value === 'number');
//   console.log(filteredArray3);

//   const array4 = ['apple', 'banana', 'orange', 'pineapple', 'watermeon'];
//   // ค่าที่มีตัวอักษรมากกว่า 6 ตัว
//   const filteredArray4 = array4.filter((value) => value.length > 6);
//   console.log(filteredArray4);

//   const array5 = [1, -3, 2, 8, -4, 5];
//   // ค่าที่เป็นเลขบวก
//   const filteredArray5 = array5.filter((value) => value > 0);
//   console.log(filteredArray5);

//   const array6 = [1, 3, 4, 5, 6, 7, 8];
//   // ค่าที่หาร 3 ลงตัว
//   const filteredArray6 = array6.filter((value) => value % 3 === 0);
//   console.log(filteredArray6);

//   const array7 = ['Elephant', 'Ant', 'Cat', 'Eagle', 'Zebra'];
//   // ค่าที่ขึ้นต้นด้วยตัว E
//   const filteredArray7 = array7.filter((value) => value.startsWith('E'));
//   console.log(filteredArray7);

//   const array8 = ['APPLE', 'oRanGE', 'PEACH', 'PaPAYA'];
//   // ค่าที่เป็นตัวพิมพ์ใหญ่ทั้งหมด
//   const filterdArray8 = array8.filter((value) => value === value.toUpperCase());
//   console.log(filterdArray8);

//   const array9 = ['Krabi', 'Chonburi', 'Buriram', 'Saraburi', 'Phrae'];
//   // ค่าที่มีคำว่า buri เป็นส่วนประกอบโดยไม่สนใจตัวพิมพ์เล็กหรือตัวพิมพ์ใหญ่
//   // const filteredArray9 = array9.filter(
//   //   (value) =>
//   //     value.includes('buri') ||
//   //     value.includes('BURI') ||
//   //     value.includes('Buri'),
//   // );
//   const filteredArray9 = array9.filter((value) =>
//     value.toLocaleLowerCase().includes('buri'),
//   );
//   console.log(filteredArray9);

//   const array10 = [
//     { name: 'Ben', age: 14 },
//     { name: 'Phil', age: 18 },
//     { name: 'John', age: 32 },
//     { name: 'Ann', age: 16 },
//     { name: 'Paul', age: 24 },
//   ];
//   // อายุไม่น้อยกว่า 18
//   const filtedArray10 = array10.filter((value) => value.age >= 18);
//   console.log(filtedArray10);

//   const array11 = [
//     { id: 1, name: 'Pepsi' },
//     { id: 2, name: 'Mirinda' },
//     { id: 3, name: 'Coke' },
//     { id: 4, name: 'Fanta' },
//     { id: 5, name: 'Sprite' },
//   ];
//   // id ไม่เท่ากับ 4
//   const filtedArray11 = array11.filter((value) => value.id !== 4);
//   console.log(filtedArray11);

//   const array12 = [
//     { name: 'John', birth: '2001-07-31' },
//     { name: 'Jack', birth: '1990-06-24' },
//     { name: 'Jim', birth: '1984-12-13' },
//     { name: 'Jeff', birth: '1996-02-05' },
//     { name: 'Joe', birth: '2002-06-13' },
//   ];
//   // เกิดเดือน 6
//   // const filteredArray12 = array12.filter((value) => value.birth.split('-')[1] === '06');
//   const filteredArray12 = array12.filter(
//     ({ birth }) => birth.slice(5, 7) === '06',
//   );
//   console.log(filteredArray12);
// })();
