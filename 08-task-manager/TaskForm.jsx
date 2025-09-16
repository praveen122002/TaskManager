import { useState } from "react";

export default function TaskForm({addTask})
{
    const [value, setValue] = useState("");
    const handleSubmit = (event) =>
    {
        event.preventDefault();
        if (value.trim())
        //not allow empty values or spaces
            {
                console.log('Form Submitted!', value)
                //Add Task to list
                addTask(value);
                setValue("")
                //clear text after submit or add
            }
    }

    return (
        <form action="" onSubmit = {handleSubmit}>
            <div className="add-task-action">
                <input 
                    type="text"
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Add a Task..."
                    className="add-task-input"
                    value={value}
                />
                <button type="submit" className="add-task-btn">Add</button>
            </div>
        </form>
    )
}
