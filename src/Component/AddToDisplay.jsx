import { useRef } from "react";

function AddToDoDisplay({AddToList,editItem })
{
    const nameRef = useRef();
  const dateRef = useRef();


    if (editItem) {
      nameRef.current.value = editItem.Name;
      dateRef.current.value = editItem.Date;
    }


    return <>
    <form action="submit" onSubmit={(event)=>AddToList(event)}>
        <input type="text" placeholder="Add Here"  className="Name_Input"  ref={nameRef}/>
        <input type="date"  className="Date_Input"  ref={dateRef}/>
        <button>{editItem ? "Update" : "Add"}</button>
    </form>
    </>
}

export default AddToDoDisplay;