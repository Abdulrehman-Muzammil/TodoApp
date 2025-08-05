import AddItems from "./AddItems";
import AddToDoDisplay from "./AddToDisplay";
import { useState } from "react";

const CreateToDo = () => {
  const [ToDoData, setToDoData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  function AddToList(event) {
    event.preventDefault();
    const Name = event.target[0].value;
    const Date = event.target[1].value;
    if (editIndex !== null) {
      const updatedData = [...ToDoData];
      updatedData[editIndex] = { Name, Date };
      setToDoData(updatedData);
      setEditIndex(null);
    } else {
      const newArr = [
        ...ToDoData,
        {
          Name,
          Date,
        },
      ];
      setToDoData(newArr);
    }

    event.target[0].value = "";
    event.target[1].value = "";
  }

  const RemoveList = (item) => {
    let newArr = ToDoData.filter((data) => data.Name !== item.Name);
    setToDoData(newArr);
  };

  const Edit_List = (item) => {
    const index = ToDoData.findIndex(
      (data) => data.Name === item.Name && data.Date === item.Date
    );
    if (index !== -1) {
      setEditIndex(index);
    }
  };

  return (
    <div className="ToDoContainer">
      <AddToDoDisplay
        AddToList={AddToList}
        editItem={editIndex !== null ? ToDoData[editIndex] : null}
      ></AddToDoDisplay>
      <AddItems
        ToDoData={ToDoData}
        RemoveList={RemoveList}
        Edit_List={Edit_List}
      ></AddItems>
    </div>
  );
};
export default CreateToDo;
