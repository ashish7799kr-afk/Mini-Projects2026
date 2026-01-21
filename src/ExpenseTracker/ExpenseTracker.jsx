import { useEffect, useState } from 'react'

import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'

function ExpenseTracker() {

  const[expenses, setExpenses] = useState(()=>{
      const saved = localStorage.getItem("expenses")
      return saved ? JSON.parse(saved) : [];
  })


  useEffect(() =>{
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])


  const expenseAdd = (expense) =>{
    setExpenses((prev) => [...prev, expense])
  }


  const DeleteHandler = (id) =>{
    setExpenses((prev) => prev.filter((item)=> item.id != id))
  }

  const totalExpenses = expenses.reduce((sum, item)=> sum + item.amount, 0)

  return (
    <>
      <div style={styles.container}>
        <h2>Expense tracker</h2>
        <ExpenseForm onAddExpense={expenseAdd}/>
        <h3 style={styles.expenseTitle}>total expense : ${totalExpenses.toFixed(2)}</h3>
        <ExpenseList expenses={expenses} onDelete={DeleteHandler}/>
      </div>
    </>
  )
}

const styles ={
  container:{
    with:"400px",
    height:"300px",
    backgroundColor: "green",
    padding:"10px 30px",
    marging:"0"
  },
  expenseTitle:{
    borderBottom:" 1px solid #fff",
    padding:"5px 0"
    
  }
}

export default ExpenseTracker
