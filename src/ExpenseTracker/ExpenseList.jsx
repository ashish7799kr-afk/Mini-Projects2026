import ExpenseItems from "./ExpenseItems"

function ExpenseList({expenses, onDelete}){

  if(expenses.length === 0){
    return <p>no yeald data </p>
  }
  return(
    <div>
       {
         expenses.map((item) =>(
            <ExpenseItems key={item.id} item={item} onDelete={onDelete} />
         ))
       }
    </div> 
  )
}
export default  ExpenseList