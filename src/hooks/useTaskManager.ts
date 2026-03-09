import { useState } from 'react'

import type { Task } from '../types'

interface UseTaskManagerResult {
    tasks: Task[]
    addTask: (title: string) => boolean
    toggleTaskCompletion: (id: string) => void
    deleteTask: (id: string) => void
}

export function useTaskManager(): UseTaskManagerResult {
    const [tasks, setTasks] = useState<Task[]>([])

    const addTask = (title: string): boolean => {
        const sanitizedTitle = title.trim()

        if (!sanitizedTitle) {
            return false
        }

        const newTask: Task = {
            id: Date.now().toString(),
            title: sanitizedTitle,
            completed: false,
            createdAt: Date.now()
        }

        setTasks(previousTasks => [newTask, ...previousTasks])
        return true
    }

    const toggleTaskCompletion = (id: string): void => {
        setTasks(previousTasks =>
            previousTasks.map(task => (task.id === id ? { ...task, completed: !task.completed } : task))
        )
    }

    const deleteTask = (id: string): void => {
        setTasks(previousTasks => previousTasks.filter(task => task.id !== id))
    }

    return {
        tasks,
        addTask,
        toggleTaskCompletion,
        deleteTask
    }
}
