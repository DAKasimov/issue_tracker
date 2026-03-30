<script lang="ts">
    import type {ITask} from "../../../types";
    import {X, Trash} from '@lucide/svelte'
    import {cn} from "$lib/utils";
    import {goalsState} from "../../../store/store.svelte"
    import {activeGoal} from "../../../store/active-goal.svelte";

    let {task}: { task: ITask } = $props()

    const completeTask = () => {
        goalsState.value.find((goal)=>
        goal.tasks.find((t)=>t.id === task.id)
        )?.tasks.forEach((t)=>{
            if (t.id === task.id) {
                t.isCompleted = !t.isCompleted
            }
        })
    }

    const removeTask = (taskId : string) => {
        const foundGoal = goalsState.value.find((g) => g.id === activeGoal.goal?.id)
        if (foundGoal) {
            foundGoal.tasks = foundGoal.tasks.filter((task) => task.id !== taskId)
        }
    }
</script>


<button onclick={completeTask} class="flex items-center gap-3 py-2 relative w-full">

    <span class="rounded-md w-5 h-5 border-[1.5px] border-white/30 flex items-center justify-center shadow">
        <X class={cn("transition-opacity", task.isCompleted ? 'opacity-25' : 'opacity-0')}/>
    </span>
    <span class={cn("", task.isCompleted ? 'line-through opacity-25' : '')}>{task.title}</span>
    <Trash class="h-5 w-5 opacity-25 absolute right-0" onclick={()=>removeTask(task.id)}/>
</button>
