import { useRef, useState } from "react"

function ExpenseForm({onAddExpense}){

  const[title, setTitle] = useState("")
  const[amount, setAmount] = useState("")
  const reftitle = useRef()


  const handleSubmit = (e) =>{
     e.preventDefault()
      
     if(!title||!amount){ return <p>Please fill all fields.</p> }

     const newExpense = {
       id: Date.now(),
       title,
       amount: parseFloat(amount)
     }

     onAddExpense(newExpense)
     setTitle("")
     setAmount("")
     reftitle.current.focus()
  }

  
  return(
    <div>
       <form action="" onSubmit={handleSubmit} >
         <input 
             type="text" 
             placeholder="Expense title "
             value={title}
             onChange={(e) => setTitle(e.target.value)}
             ref ={reftitle}
         />
         <input
             type="text"
             placeholder="add amount $:"
             value={amount}
             onChange={(e)=> setAmount(e.target.value)}
         />
         <button type="submit">Add</button>
       </form>
    </div> 
  )
}

export default  ExpenseForm