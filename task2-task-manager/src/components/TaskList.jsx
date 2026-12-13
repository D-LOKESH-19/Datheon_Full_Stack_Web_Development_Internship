import TaskItem from './TaskItem.jsx';
import styles from './TaskList.module.css';

export default function TaskList({ tasks, today, canReorder, onReorder, ...actions }) {
  function moveControls(task, index) {
    if (!canReorder) return null;
    const step = (neighbour) => neighbour && (() => onReorder(task.id, neighbour.id));

    return {
      up: step(tasks[index - 1]),
      down: step(tasks[index + 1]),
      drop: (draggedId) => onReorder(draggedId, task.id),
    };
  }

  return (
    <ul className={styles.list}>
      {tasks.map((task, index) => (
        <TaskItem
          key={task.id}
          task={task}
          today={today}
          move={moveControls(task, index)}
          {...actions}
        />
      ))}
    </ul>
  );
}
