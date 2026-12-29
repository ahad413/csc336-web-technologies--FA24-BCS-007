// Derived from roll number FA24-BCS-007
const N = 7;
module.exports = { N, P: (N % 5) + 8, Q: (N % 5) + 3, T: N * 100, SHIPPING: 200 };
