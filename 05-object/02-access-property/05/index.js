(function () {
  // Insert code here
  // const productDetails = (
  //   productName,
  //   productQuantity,
  //   pricePerPiece,
  //   discount = 0,
  // ) =>
  //   {
  //     let discountCheck = validateValue(discount);
  //     let finalPrice;
  //     if (discountCheck === null) {
  //       const productNoDiscount = {
  //         productName: productName,
  //         productQuantity: productQuantity,
  //         pricePerPiece: pricePerPiece,
  //       };
  //       finalPrice = calFinalPrice(
  //         productNoDiscount.pricePerPiece,
  //         productNoDiscount.discount,
  //       );
  //     } else {
  //       const productWithDiscount = {
  //         productName: productName,
  //         productQuantity: productQuantity,
  //         pricePerPiece: pricePerPiece,
  //         discount: discount,
  //       };
  //       finalPrice = calFinalPrice(
  //         productWithDiscount.pricePerPiece,
  //         productWithDiscount.discount,
  //       );
  //     }
  //     return finalPrice;
  //   };
  // const productDetails = (
  //   productName,
  //   productQuantity,
  //   pricePerPiece,
  //   discount = 0,
  // ) => {
  //   if (pricePerPiece <= 0) {
  //     throw new Error('Price must be positive');
  //   }
  //   if (discount <= 0) {
  //     throw new Error('Discount must be positive');
  //   }
  //   const finalPrice = calFinalPrice(pricePerPiece, discount);
  //   return {
  //     productName,
  //     productQuantity,
  //     pricePerPiece,
  //     discount,
  //     finalPrice,
  //   };
  // };
  // const result = productDetails('Nike', 5, -620, 'gg');
  // console.log(result);
})();

function validateValue(value) {
  if (value === null) return 0;

  let num = Number(value);
  if (Number.isNaN(num) || num <= 0) return 0;
  return num;
}
function calFinalPrice(price, discount) {
  return price - (price * discount) / 100;
}
