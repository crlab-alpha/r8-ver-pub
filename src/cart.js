function total(items, coupon) {
  const sum = items.reduce((acc, item) => acc + item.price * item.count, 0);
  return coupon === 'HALF' ? sum / 2 : sum;
}
module.exports = { total };
