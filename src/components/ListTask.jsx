import { useState } from "react";

export default function ListTask() {
    const [newTask, setNewTask] = useState('');


    const [tasks, setTasks] = useState([
        "Pane",
        "Pizza",
        "Tonnarelli all'uovo"
    ]);

    function addTask(event) {
        event.preventDefault();
        setTasks([...tasks, newTask]);
        setNewTask('');
    }

    function removeTask(index) {
        const trimmedTaskList = tasks.filter((element, i) => {
            return index !== i;
        })
        setTasks(trimmedTaskList);
    }

    return (
        <section className="tasks">
            <h2>
                Elementi della mia lista:
            </h2>
            <ul>
                {tasks.map((singleTask, indice) => (
                    <li
                        className="task"
                        key={indice}
                    >
                        {singleTask}
                        <button
                            onClick={() => { removeTask(indice) }}>
                            elimina
                        </button>
                    </li>

                ))}
            </ul>

            <form onSubmit={addTask}>
                <input
                    type="text"
                    value={newTask}
                    onChange={event => {
                        setNewTask(event.target.value);
                    }}
                />

                <button type="submit">
                    Invia
                </button>
            </form>



        </section>
    )


}