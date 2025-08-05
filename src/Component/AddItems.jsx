const AddItems = ({ ToDoData, Edit_List, RemoveList }) => {
  return (
    <ul>
      {ToDoData.map((item) => {
        return (
          <li  key={item.Name + item.Date}>
            <div className="Name_div">
              <h3>{item.Name}</h3>
            </div>
            <div className="Date_div">
              <h3>{item.Date}</h3>
            </div>
            <button onClick={()=>Edit_List(item)} >Edit</button>
            <button onClick={()=>RemoveList(item)} >Remove</button>
          </li>
        );
      })}
    </ul>
  );
};
export default AddItems;
