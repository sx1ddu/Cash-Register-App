let price = 19.5;
let cid = [
  ["PENNY", 0.5],
  ["NICKEL", 0],
  ["DIME", 0],
  ["QUARTER", 0],
  ["ONE", 0],
  ["FIVE", 0],
  ["TEN", 0],
  ["TWENTY", 0],
  ["ONE HUNDRED", 0]
];

const currencyMap = {
  "PENNY": 0.01,
  "NICKEL": 0.05,
  "DIME": 0.1,
  "QUARTER": 0.25,
  "ONE": 1,
  "FIVE": 5,
  "TEN": 10,
  "TWENTY": 20,
  "ONE HUNDRED": 100
};

document.getElementById("purchase-btn").addEventListener("click", () => {
  const cash = parseFloat(document.getElementById("cash").value);
  const output = document.getElementById("change-due");

  if (cash < price) {
    alert("Customer does not have enough money to purchase the item");
    return;
  } else if (cash === price) {
    output.textContent = "No change due - customer paid with exact cash";
    return;
  }

  let changeDue = parseFloat((cash - price).toFixed(2));
  let totalCid = parseFloat(cid.reduce((sum, curr) => sum + curr[1], 0).toFixed(2));

  if (totalCid < changeDue) {
    output.textContent = "Status: INSUFFICIENT_FUNDS";
    return;
  }


  if (totalCid === changeDue) {
    let closedOutput = "Status: CLOSED";
    for (let [unit, amount] of cid) {
      if (amount > 0) {
        closedOutput += ` ${unit}: $${amount.toFixed(2)}`;
      }
    }
    output.textContent = closedOutput;
    return;
  }

  let changeArray = [];
  let reversedCid = [...cid].reverse();

  for (let [unit, amount] of reversedCid) {
    let unitValue = currencyMap[unit];
    let amountUsed = 0;

    while (changeDue >= unitValue && amount >= unitValue) {
      changeDue = parseFloat((changeDue - unitValue).toFixed(2));
      amount -= unitValue;
      amountUsed += unitValue;
    }

    if (amountUsed > 0) {
      changeArray.push([unit, parseFloat(amountUsed.toFixed(2))]);
    }
  }

  if (changeDue > 0) {
    output.textContent = "Status: INSUFFICIENT_FUNDS";
    return;
  }

  let result = "Status: OPEN";
  for (let [unit, amt] of changeArray) {
    result += ` ${unit}: $${amt.toFixed(2)}`;
  }
  output.textContent = result;
});
