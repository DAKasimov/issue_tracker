import type {IGoal} from "../types";

class PersistedState<T> {
    value = $state<T>() as T

    constructor(key: string, initial: T) {
        const stored = localStorage.getItem(key)
        this.value = stored ? JSON.parse(stored) : initial

        $effect.root(() => {
            $effect(() => {
                localStorage.setItem(key, JSON.stringify(initial))
            })
        })

    }
}

export const goalsState = new PersistedState<IGoal[]>('goals', [
    // {
    //     id: 'goal-1',
    //     title: 'Create Growth',
    //     image: '/images/wp-1.jpg',
    //     bigImage : '/images/wp-1.jpg',
    //     tasks: [
    //         {id: 'task-1', title: 'Research market trends', isCompleted: true},
    //         {id: 'task-2', title: 'Research market trends', isCompleted: false},
    //         {id: 'task-3', title: 'Research market trends', isCompleted: true},
    //         {id: 'task-4', title: 'Research market trends', isCompleted: false},
    //         {id: 'task-5', title: 'Research market trends', isCompleted: true},
    //     ]
    // }
])