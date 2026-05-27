const PRICES = {
  child: 5,
  teen: 7,
  adult: 10,
  senior: 6,
  tuesday: 5,
};

const LOYALTY_DISCOUNT = 2;

function applyLoyaltyDiscount(price) {
  return price - LOYALTY_DISCOUNT;
}

function getBasePrice(age, day) {
  if (age < 3) return 0;
  if (day === "tuesday") return PRICES.tuesday;
  if (age <= 12) return PRICES.child;
  if (age <= 17) return PRICES.teen;
  if (age <= 64) return PRICES.adult;

  return PRICES.senior;
}

function calculateTotal() {
  const age = Number(document.getElementById("age").value);
  const hasLoyaltyCard = document.getElementById("hasLoyaltyCard").checked;
  const day = document.getElementById("day").value;

  let total = getBasePrice(age, day);

  if (hasLoyaltyCard && total > 0) {
    total = applyLoyaltyDiscount(total);
  }

  document.getElementById("total").innerText =
    total === 0 ? "Free" : `$ ${total}`;
}

document.getElementById("calculate").addEventListener("click", calculateTotal);

// function countLoyaltyCardDiscount(basePrice) {
//   return basePrice - 2;
// }

// function calculateTotal() {
//   const age = document.getElementById("age").value;
//   const hasLoyaltyCard = document.getElementById("hasLoyaltyCard").checked;
//   const day = document.getElementById("day").value;

//   let total;

//   if (age < 3) {
//     total = 0;
//   } else if (day == "tuesday" || (age >= 3 && age <= 12)) {
//     basePrice = 5;
//     total = hasLoyaltyCard ? countLoyaltyCardDiscount(basePrice) : basePrice;
//   } else if (age >= 13 && age <= 17) {
//     basePrice = 7;
//     total = hasLoyaltyCard ? countLoyaltyCardDiscount(basePrice) : basePrice;
//   } else if (age >= 18 && age <= 64) {
//     basePrice = 10;
//     total = hasLoyaltyCard ? countLoyaltyCardDiscount(basePrice) : basePrice;
//   } else if (age >= 65) {
//     basePrice = 6;
//     total = hasLoyaltyCard ? countLoyaltyCardDiscount(basePrice) : basePrice;
//   }

//   if (total == 0) {
//     document.getElementById("total").innerText = `Free`;
//   } else {
//     document.getElementById("total").innerText = `$ ${total}`;
//   }
// }

// document.getElementById("calculate").addEventListener("click", calculateTotal);
