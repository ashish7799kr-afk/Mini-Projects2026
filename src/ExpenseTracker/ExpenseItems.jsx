

function ExpenseItems({item, onDelete}){
  const styles = {
    expenseItem:{
      borderBottom:"1px solid #fff",
      paddingBottom:"5px",
      paddingTop:"8px",
      textAline: "center"
      
    },
    ondeleteBtn:{
      padding:"0px 20px"


    }
  }
  return(
    <div style={styles.expenseItem}>
       <span>{item.title}</span>
       <span style={{padding:"0px 30px"}}>$: {item.amount}</span>
       <button style={styles.ondeleteBtn} onClick={()=> onDelete(item.id)}> 😋Delete</button>
    </div> 
  )
}
export default  ExpenseItems