<script lang="ts">
    import {activeGoal} from "../../../store/active-goal.svelte";
    import GoalProgress from "../../sidebar/goal-list/GoalProgress.svelte";
    import {calcTotalProgress} from "../../../utils/calc-total-progress";
    import IconCircle from "../header/IconCircle.svelte";
    import {Flame} from "@lucide/svelte";
    import TaskItem from "./TaskItem.svelte";
    import {goalsState} from "../../../store/store.svelte";

    let newTaskTitle = ''
    const createTask = (e: KeyboardEvent) => {
        if (e.key === "Enter" && newTaskTitle.trim() && activeGoal.goal) {
            const foundGoal = goalsState.value.find((g) => g.id === activeGoal.goal?.id)
            if (foundGoal) {
                foundGoal.tasks = [
                    ...foundGoal.tasks,
                    {
                        id: crypto.randomUUID(),
                        title: newTaskTitle.trim(),
                        isCompleted: false,
                    }
                ]
                newTaskTitle = ''
            }
        }
    }
</script>

<div class="py-layout w-10/12 mx-auto">
    <img src={activeGoal.goal?.bigImage} alt={activeGoal.goal?.title}
         class="rounded-xl mb-2"
         style="filter: saturate(120%)"
    >
    <h1 class="border-b border-border pb-3 mb-2 font-medium text-2xl">{activeGoal.goal?.title}</h1>

    <div class="flex items-center justify-between">
        <GoalProgress isAlternative progress={calcTotalProgress(activeGoal.goal)}/>
        <div class="mt-2 flex items-center gap-2 text-sm">
            Количесво задач: {activeGoal.goal?.tasks.length}
            <IconCircle Icon={Flame} className="opacity-100"/>
        </div>
    </div>
    <div class="mt-5">
        {#each activeGoal.goal?.tasks as task}
            <TaskItem {task}/>
        {/each}
    </div>

    <div
            class="mt-4 flex w-full items-center gap-1.5 rounded border
           border-transparent px-2 py-[0.19rem] transition-colors
           focus-within:border-white/15"
    >
        <input
                type="text"
                placeholder="Введите новую задачу"
                class="bg-transparent outline-0 w-full"
                bind:value={newTaskTitle}
                on:keydown={createTask}
        />

    </div>
</div>