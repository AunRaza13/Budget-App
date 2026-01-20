const errorMsg = document.querySelector(".error_message");
const budgetInput = document.querySelector(".budget_input");
const expenseDesc = document.querySelector(".expenses_input");
const expenseAmount = document.querySelector(".expenses_amount");
const tblRecord = document.querySelector(".table_data");
const cardContainer = document.querySelector(".cards");

// cards content
const budgetCard = document.querySelector(".budget_card");
const expenseCard = document.querySelector(".expenses_card");
const balanceCard = document.querySelector(".balance_card");

let itemList = [];
let itemId = 1;

function btnEvents() {
  const btnBudget = document.getElementById("btn_budget");
  const btnExpense = document.getElementById("btn_expenses");

  btnBudget.addEventListener("click", (e) => {
    e.preventDefault();
    budgetFunc();
  });

  btnExpense.addEventListener("click", (e) => {
    e.preventDefault();
    expensesFunc();
  });
}

document.addEventListener("DOMContentLoaded", btnEvents);

function expensesFunc() {
  let expensesDescVal = expenseDesc.value;
  let expensesAmountVal = expenseAmount.value;

  if (expensesDescVal == "" || expensesAmountVal == "" || budgetInput < 0) {
    errorMessage("Please Enter Expenses Desc or Expenses Amount");
  } else {
    let amount = parseInt(expensesAmountVal);
    expenseAmount.value = "";
    expenseDesc.value = "";

    let expenses = {
      id: itemId,
      title: expensesDescVal,
      amount: amount,
    };
    itemId++;
    itemList.push(expenses);

    addExpenses(expenses);
    showBalance();
  }
}

function addExpenses(expensesPara) {
  const html = `<ul class="table_tr_content">
                    <li data-id=${expensesPara.id}>${expensesPara.id}</li>
                    <li>${expensesPara.title}</li>
                    <li><span>$</span>${expensesPara.amount}</li>
                    <li>
                        <button type="button" class="btn_edit">Edit</button>
                        <button type="button" class="btn_delete">Delete</button>
                    </li>
                </ul>`;
                tblRecord.insertAdjacentHTML("beforeend",html)

                const btnEdit = document.querySelectorAll(".btn_edit")
                const btnDelet = document.querySelectorAll(".btn_delete")
                const content_id = document.querySelectorAll(".table_tr_content")

                btnEdit.forEach((btnedit)=>{
                  btnedit.addEventListener("click",(el)=>{
                    let id;

                    content_id.forEach((ids)=>{
                      id = ids.firstElementChild.dataset.id;
                    })
                    let element = el.target.parentElement.parentElement;
                    element.remove()

                    let expenses = itemList.filter(function(item){
                      return item.id == id;
                    })
                    
                    expenseDesc.value = expenses[0].title;
                    expenseAmount.value = expenses[0].amount;
                    
                    let tempList = itemList.filter(function(item){
                      return item.id != id;
                    })
                    itemList = tempList;
                    
                  })
                })


                btnDelet.forEach((btndelete)=>{
                  btndelete.addEventListener("click",(el)=>{
                    let id;

                    content_id.forEach((ids)=>{
                      id = ids.firstElementChild.dataset.id;
                    })

                    let element = el.target.parentElement.parentElement;
                    element.remove();

                    let tempList = itemList.filter(function(item){
                      return item.id != id;
                    })
                    itemList = tempList;
                    showBalance()
                  })
                })


}


function budgetFunc() {
  const budgetVal = budgetInput.value;

  if (budgetVal == "" || budgetVal < 0) {
    errorMessage("Please Enter Budget or Budget must be more than 0");
  } else {
    budgetCard.textContent = budgetVal;
    budgetInput.value = "";
    showBalance();
  }
}

function showBalance() {
  const expenses = totalExpenses();
  const total = parseInt(budgetCard.textContent) - expenses;
  balanceCard.textContent = total;
}

function totalExpenses() {
  let total = 0;
  if (itemList.length > 0) {
    total = itemList.reduce(function (acc,curr){
      acc += curr.amount;
      return acc;
    }, 0)
  }
  expenseCard.textContent = total
  return total;
}

function errorMessage(message) {
  errorMsg.textContent = message;
  errorMsg.classList.add("error");
  setTimeout(() => {
    errorMsg.classList.remove("error");
  }, 5000);
}
