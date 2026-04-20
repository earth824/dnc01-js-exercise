(function () {
  // Insert code here
  const styles = ['Jazz', 'Blues'];
  styles.push('Rock-n-Roll');
  styles[Math.floor((styles.length - 1) / 2)] = 'Classics';
  delete styles[0]; // or use styles.shift() to remove the first element and shift the rest

  // console.log(styles);
  // console.log(`Length of styles array : ${styles.length}`);
})();
